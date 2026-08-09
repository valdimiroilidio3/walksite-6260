import { useEffect, useMemo, useState } from "react";
import { Link } from "wouter";
import { ArrowUpRight, RotateCcw, Search, SlidersHorizontal, X } from "lucide-react";
import { Logo } from "../components/logo";
import { Footer } from "../components/sections";
import {
  COLORS,
  PROJECTS,
  STYLES,
  type ColorTag,
  type Project,
  type Style,
} from "../lib/portfolio";

const PURPLE = "#8b2bff";

type Sort = "recentes" | "antigos" | "az";

function Chip({
  active,
  onClick,
  children,
  dot,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
  dot?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className="flex w-full items-center gap-2.5 border px-3.5 py-2.5 text-left text-[13px] font-medium transition-all duration-200"
      style={{
        borderColor: active ? PURPLE : "rgba(255,255,255,0.12)",
        background: active ? "rgba(139,43,255,0.14)" : "transparent",
        color: active ? "#fff" : "rgba(245,245,247,0.62)",
        boxShadow: active ? `0 0 0 1px ${PURPLE}, 0 8px 30px -14px ${PURPLE}` : "none",
      }}
    >
      {dot && (
        <span
          className="h-2.5 w-2.5 shrink-0 rounded-full"
          style={{ background: dot, boxShadow: `0 0 10px ${dot}` }}
        />
      )}
      {children}
    </button>
  );
}

function Card({ p, i }: { p: Project; i: number }) {
  return (
    <article
      className={`group relative overflow-hidden border border-white/10 bg-[#0b0b10] transition-all duration-500 ${
        p.wide ? "sm:col-span-2" : ""
      }`}
      style={{
        animation: `wk-pop 520ms cubic-bezier(0.22,1,0.36,1) ${i * 45}ms both`,
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = p.glow;
        e.currentTarget.style.boxShadow = `0 30px 80px -30px ${p.glow}, 0 0 0 1px ${p.glow}`;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)";
        e.currentTarget.style.boxShadow = "none";
      }}
    >
      <div
        className={`w-full overflow-hidden ${
          p.wide ? "aspect-square sm:aspect-[2/1]" : "aspect-square"
        }`}
      >
        <img
          src={p.img}
          alt={p.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.06]"
        />
      </div>

      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background: `linear-gradient(to top, ${p.glow}44 0%, transparent 55%)`,
        }}
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07070a] via-[#07070a]/55 via-25% to-transparent to-55%" />

      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5">
        <div className="min-w-0">
          <p className="wk-eyebrow text-white/50">
            {p.client} · {p.year}
          </p>
          <h3 className="wk-display mt-1.5 truncate text-sm sm:text-base">{p.title}</h3>
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {p.styles.map((s) => (
              <span
                key={s}
                className="wk-tag border border-white/15 px-2 py-0.5 text-[11px] text-white/55"
              >
                {s}
              </span>
            ))}
          </div>
        </div>
        <span
          className="flex h-10 w-10 shrink-0 translate-y-2 items-center justify-center opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100"
          style={{ background: p.glow, color: "#08080b" }}
        >
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </div>
    </article>
  );
}

function Portfolio() {
  const [styles, setStyles] = useState<Style[]>([]);
  const [colors, setColors] = useState<ColorTag[]>([]);
  const [q, setQ] = useState("");
  const [sort, setSort] = useState<Sort>("recentes");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.documentElement.style.setProperty("--accent", PURPLE);
    document.documentElement.style.setProperty("--accent-2", "#c06bff");
    document.documentElement.style.setProperty("--accent-ink", "#ffffff");
    document.documentElement.style.setProperty(
      "--accent-soft",
      "rgba(139,43,255,0.16)",
    );
    window.scrollTo(0, 0);
  }, []);

  const toggle = <T,>(list: T[], v: T, set: (x: T[]) => void) =>
    set(list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);

  const results = useMemo(() => {
    const term = q.trim().toLowerCase();
    const out = PROJECTS.filter((p) => {
      const okStyle = !styles.length || styles.some((s) => p.styles.includes(s));
      const okColor = !colors.length || colors.some((c) => p.colors.includes(c));
      const okTerm =
        !term ||
        p.title.toLowerCase().includes(term) ||
        p.client.toLowerCase().includes(term) ||
        p.styles.join(" ").toLowerCase().includes(term);
      return okStyle && okColor && okTerm;
    });
    if (sort === "az") return [...out].sort((a, b) => a.title.localeCompare(b.title));
    if (sort === "antigos") return [...out].sort((a, b) => a.year - b.year);
    return [...out].sort((a, b) => b.year - a.year);
  }, [styles, colors, q, sort]);

  const activeCount = styles.length + colors.length + (q ? 1 : 0);
  const reset = () => {
    setStyles([]);
    setColors([]);
    setQ("");
  };

  const filters = (
    <div className="space-y-9">
      <div>
        <div className="mb-4 flex items-center justify-between">
          <p className="wk-eyebrow text-white/45">Estilo</p>
          {styles.length > 0 && (
            <button
              type="button"
              onClick={() => setStyles([])}
              className="text-[11px] text-white/40 hover:text-white"
            >
              limpar
            </button>
          )}
        </div>
        <div className="space-y-2">
          {STYLES.map((s) => (
            <Chip
              key={s}
              active={styles.includes(s)}
              onClick={() => toggle(styles, s, setStyles)}
            >
              {s}
              <span className="ml-auto text-[11px] text-white/30">
                {PROJECTS.filter((p) => p.styles.includes(s)).length}
              </span>
            </Chip>
          ))}
        </div>
      </div>

      <div>
        <div className="mb-4 flex items-center justify-between">
          <p className="wk-eyebrow text-white/45">Cores</p>
          {colors.length > 0 && (
            <button
              type="button"
              onClick={() => setColors([])}
              className="text-[11px] text-white/40 hover:text-white"
            >
              limpar
            </button>
          )}
        </div>
        <div className="space-y-2">
          {COLORS.map((c) => (
            <Chip
              key={c.tag}
              dot={c.hex}
              active={colors.includes(c.tag)}
              onClick={() => toggle(colors, c.tag, setColors)}
            >
              {c.tag}
              <span className="ml-auto text-[11px] text-white/30">
                {PROJECTS.filter((p) => p.colors.includes(c.tag)).length}
              </span>
            </Chip>
          ))}
        </div>
      </div>

      <button
        type="button"
        onClick={reset}
        disabled={!activeCount}
        className="flex w-full items-center justify-center gap-2 border border-white/12 py-3 text-[13px] text-white/60 transition-colors hover:bg-white/5 disabled:opacity-35"
      >
        <RotateCcw className="h-3.5 w-3.5" />
        Repor filtros
      </button>
    </div>
  );

  return (
    <div className="min-h-screen bg-[var(--wk-bg)] text-[var(--wk-text)]">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[rgba(7,7,10,0.8)] backdrop-blur-xl">
        <div className="wk-shell flex h-[72px] items-center justify-between">
          <Link href="/" className="shrink-0">
            <Logo className="h-6 sm:h-7" />
          </Link>
          <nav className="flex items-center gap-5 text-[13px] md:gap-8 md:text-sm">
            <Link href="/" className="wk-display wk-underline py-1 text-[12px] text-white/65 hover:text-white">
              Início
            </Link>
            <span
              className="wk-display py-1 text-[12px] text-white"
              style={{ borderBottom: `2px solid ${PURPLE}` }}
            >
              Portfólio
            </span>
            <a
              href="/#servicos"
              className="wk-display wk-underline hidden py-1 text-[12px] text-white/65 hover:text-white sm:inline"
            >
              Serviços
            </a>
          </nav>
          <a
            href="/#contacto"
            className="wk-display hidden px-5 py-2.5 text-[12px] sm:inline-block"
            style={{ background: PURPLE, color: "#fff" }}
          >
            Falar connosco
          </a>
        </div>
      </header>

      {/* hero da página */}
      <section className="relative overflow-hidden border-b border-white/10">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background: `radial-gradient(70% 120% at 20% 0%, rgba(139,43,255,0.22) 0%, transparent 62%)`,
          }}
        />
        <div className="wk-shell relative py-16 sm:py-24">
          <p className="wk-eyebrow mb-5" style={{ color: PURPLE }}>
            Portfólio · {PROJECTS.length} projectos
          </p>
          <h1 className="wk-display max-w-4xl text-[clamp(1.8rem,5.4vw,4.4rem)]">
            Arte que grita{" "}
            <span className="wk-marker" style={{ color: "#fff" }}>
              antes de falar.
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-white/60">
            Capas, campanhas e identidades feitas à mão — spray, textura e
            tipografia com atitude. Filtra por estilo ou por cor.
          </p>
        </div>
      </section>

      <div className="wk-shell grid gap-10 py-12 lg:grid-cols-[240px_1fr] lg:gap-14">
        {/* sidebar desktop */}
        <aside className="hidden lg:block">
          <div className="sticky top-[104px]">{filters}</div>
        </aside>

        <div>
          {/* barra de topo */}
          <div className="mb-8 flex flex-wrap items-center gap-3">
            <div className="relative min-w-[200px] flex-1">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-white/35" />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Procurar projecto ou cliente…"
                className="w-full border border-white/12 bg-transparent py-3 pr-3 pl-10 text-sm outline-none transition-colors placeholder:text-white/30 focus:border-[#8b2bff]"
              />
            </div>

            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as Sort)}
              className="border border-white/12 bg-[#0b0b10] px-4 py-3 text-sm text-white/70 outline-none focus:border-[#8b2bff]"
            >
              <option value="recentes">Mais recentes</option>
              <option value="antigos">Mais antigos</option>
              <option value="az">A → Z</option>
            </select>

            <button
              type="button"
              onClick={() => setOpen(true)}
              className="flex items-center gap-2 border border-white/12 px-4 py-3 text-sm text-white/70 lg:hidden"
            >
              <SlidersHorizontal className="h-4 w-4" />
              Filtros
              {activeCount > 0 && (
                <span
                  className="ml-1 flex h-5 min-w-5 items-center justify-center px-1 text-[11px] font-semibold"
                  style={{ background: PURPLE, color: "#fff" }}
                >
                  {activeCount}
                </span>
              )}
            </button>
          </div>

          {/* filtros activos */}
          {activeCount > 0 && (
            <div className="mb-6 flex flex-wrap items-center gap-2">
              <span className="text-xs text-white/40">
                {results.length} resultado{results.length === 1 ? "" : "s"}
              </span>
              {[...styles, ...colors].map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() =>
                    (STYLES as string[]).includes(t)
                      ? toggle(styles, t as Style, setStyles)
                      : toggle(colors, t as ColorTag, setColors)
                  }
                  className="flex items-center gap-1.5 border px-2.5 py-1 text-[11px]"
                  style={{ borderColor: PURPLE, color: "#fff" }}
                >
                  {t}
                  <X className="h-3 w-3" />
                </button>
              ))}
            </div>
          )}

          {results.length ? (
            <div className="grid gap-5 sm:grid-cols-2">
              {results.map((p, i) => (
                <Card key={p.slug} p={p} i={i} />
              ))}
            </div>
          ) : (
            <div className="border border-white/10 py-24 text-center">
              <p className="wk-display text-xl">Nada por aqui.</p>
              <p className="mt-3 text-sm text-white/50">
                Nenhum projecto corresponde a estes filtros.
              </p>
              <button
                type="button"
                onClick={reset}
                className="mt-6 px-6 py-3 text-sm font-semibold"
                style={{ background: PURPLE, color: "#fff" }}
              >
                Repor filtros
              </button>
            </div>
          )}
        </div>
      </div>

      {/* drawer mobile */}
      {open && (
        <div className="fixed inset-0 z-[60] lg:hidden">
          <button
            type="button"
            aria-label="Fechar filtros"
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            onClick={() => setOpen(false)}
          />
          <div className="absolute inset-y-0 right-0 w-[88%] max-w-sm overflow-y-auto border-l border-white/10 bg-[#08080c] p-6">
            <div className="mb-8 flex items-center justify-between">
              <p className="wk-display text-base">Filtros</p>
              <button type="button" onClick={() => setOpen(false)} aria-label="Fechar">
                <X className="h-5 w-5" />
              </button>
            </div>
            {filters}
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="wk-display mt-8 w-full py-3.5 text-[13px]"
              style={{ background: PURPLE, color: "#fff" }}
            >
              Ver {results.length} projecto{results.length === 1 ? "" : "s"}
            </button>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}

export default Portfolio;
