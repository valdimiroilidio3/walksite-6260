export type Palette = {
  accent: string;
  accent2: string;
  ink: string;
  soft: string;
};

type RGB = [number, number, number];

const hex = ([r, g, b]: RGB) =>
  "#" +
  [r, g, b].map((v) => Math.round(v).toString(16).padStart(2, "0")).join("");

function toHsl([r, g, b]: RGB) {
  const rr = r / 255,
    gg = g / 255,
    bb = b / 255;
  const max = Math.max(rr, gg, bb);
  const min = Math.min(rr, gg, bb);
  const l = (max + min) / 2;
  const d = max - min;
  let h = 0;
  let s = 0;
  if (d !== 0) {
    s = d / (1 - Math.abs(2 * l - 1));
    if (max === rr) h = ((gg - bb) / d) % 6;
    else if (max === gg) h = (bb - rr) / d + 2;
    else h = (rr - gg) / d + 4;
    h *= 60;
    if (h < 0) h += 360;
  }
  return { h, s, l };
}

function fromHsl(h: number, s: number, l: number): RGB {
  const c = (1 - Math.abs(2 * l - 1)) * s;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = l - c / 2;
  let p: RGB = [0, 0, 0];
  if (h < 60) p = [c, x, 0];
  else if (h < 120) p = [x, c, 0];
  else if (h < 180) p = [0, c, x];
  else if (h < 240) p = [0, x, c];
  else if (h < 300) p = [x, 0, c];
  else p = [c, 0, x];
  return [(p[0] + m) * 255, (p[1] + m) * 255, (p[2] + m) * 255];
}

function luminance([r, g, b]: RGB) {
  const f = (v: number) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
}

const contrast = (a: RGB, b: RGB) => {
  const la = luminance(a);
  const lb = luminance(b);
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
};

/** Escolhe preto ou branco conforme o contraste WCAG contra a cor de fundo. */
function inkFor(rgb: RGB) {
  return contrast(rgb, [0, 0, 0]) >= contrast(rgb, [255, 255, 255])
    ? "#08080b"
    : "#ffffff";
}

/** Empurra a cor para uma faixa legível sobre fundo escuro. */
function normalize(rgb: RGB, minL = 0.42, maxL = 0.68): RGB {
  const { h, s, l } = toHsl(rgb);
  const s2 = Math.min(1, Math.max(0.62, s));
  const l2 = Math.min(maxL, Math.max(minL, l));
  return fromHsl(h, s2, l2);
}

export function buildPalette(primary: RGB, secondary?: RGB): Palette {
  const a = normalize(primary);
  const { h } = toHsl(a);
  const b = secondary
    ? normalize(secondary, 0.46, 0.72)
    : fromHsl((h + 26) % 360, 0.9, 0.62);
  return {
    accent: hex(a),
    accent2: hex(b),
    ink: inkFor(a),
    soft: `rgba(${Math.round(a[0])}, ${Math.round(a[1])}, ${Math.round(a[2])}, 0.16)`,
  };
}

/**
 * Extrai as duas cores mais vibrantes de uma imagem.
 * Faz binning por matiz, pontua por (frequência x saturação) e evita
 * que a cor secundária caia no mesmo matiz da primária.
 */
export async function extractPalette(src: string): Promise<Palette | null> {
  try {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.decoding = "async";
    img.src = src;
    await img.decode();

    const W = 128;
    const H = Math.max(1, Math.round((img.naturalHeight / img.naturalWidth) * W));
    const canvas = document.createElement("canvas");
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return null;
    ctx.drawImage(img, 0, 0, W, H);
    const { data } = ctx.getImageData(0, 0, W, H);

    const BINS = 24; // 15º por bin
    const bins = Array.from({ length: BINS }, () => ({
      score: 0,
      r: 0,
      g: 0,
      b: 0,
      n: 0,
    }));

    for (let i = 0; i < data.length; i += 4) {
      const rgb: RGB = [data[i], data[i + 1], data[i + 2]];
      const { h, s, l } = toHsl(rgb);
      if (l < 0.14 || l > 0.9 || s < 0.32) continue; // ignora fundo/branco estourado
      const weight = s * s * (1 - Math.abs(l - 0.55));
      const bin = bins[Math.floor(h / (360 / BINS)) % BINS];
      bin.score += weight;
      bin.r += rgb[0] * weight;
      bin.g += rgb[1] * weight;
      bin.b += rgb[2] * weight;
      bin.n += weight;
    }

    const ranked = bins
      .filter((b) => b.n > 0)
      .map((b) => ({
        score: b.score,
        rgb: [b.r / b.n, b.g / b.n, b.b / b.n] as RGB,
      }))
      .sort((x, y) => y.score - x.score);

    if (!ranked.length) return null;

    const primary = ranked[0].rgb;
    const ph = toHsl(primary).h;
    const second = ranked
      .slice(1)
      .find((c) => {
        const d = Math.abs(toHsl(c.rgb).h - ph);
        const dist = Math.min(d, 360 - d);
        return dist > 25 && c.score > ranked[0].score * 0.18;
      })?.rgb;

    return buildPalette(primary, second);
  } catch {
    return null;
  }
}

export function applyPalette(p: Palette) {
  const s = document.documentElement.style;
  s.setProperty("--accent", p.accent);
  s.setProperty("--accent-2", p.accent2);
  s.setProperty("--accent-ink", p.ink);
  s.setProperty("--accent-soft", p.soft);
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute("content", p.accent);
}
