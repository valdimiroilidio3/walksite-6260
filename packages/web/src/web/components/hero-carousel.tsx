import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowUpRight, Pause, Play } from "lucide-react";
import { SLIDES, SLIDE_DURATION_MS } from "../lib/slides";
import { applyPalette, extractPalette, type Palette } from "../lib/palette";

export function HeroCarousel() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [progress, setProgress] = useState(0);
  const cache = useRef<Record<number, Palette>>({});
  const elapsed = useRef(0);
  const last = useRef<number>(0);
  const raf = useRef<number>(0);

  const go = useCallback((next: number) => {
    elapsed.current = 0;
    setProgress(0);
    setIndex(((next % SLIDES.length) + SLIDES.length) % SLIDES.length);
  }, []);

  /* Cor: aplica a seed imediatamente, depois refina com a cor real da imagem. */
  useEffect(() => {
    const slide = SLIDES[index];
    applyPalette(cache.current[index] ?? slide.seed);
    if (cache.current[index]) return;
    let alive = true;
    extractPalette(slide.src).then((p) => {
      if (!alive || !p) return;
      cache.current[index] = p;
      applyPalette(p);
    });
    return () => {
      alive = false;
    };
  }, [index]);

  /* Autoplay com relógio real (imune a throttling de aba inactiva). */
  useEffect(() => {
    last.current = performance.now();
    const tick = (now: number) => {
      const dt = now - last.current;
      last.current = now;
      if (!paused && !document.hidden) {
        elapsed.current += dt;
        const p = elapsed.current / SLIDE_DURATION_MS;
        if (p >= 1) {
          elapsed.current = 0;
          setProgress(0);
          setIndex((i) => (i + 1) % SLIDES.length);
        } else {
          setProgress(p);
        }
      }
      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf.current);
  }, [paused]);

  /* Pré-carrega o slide seguinte. */
  useEffect(() => {
    const img = new Image();
    img.src = SLIDES[(index + 1) % SLIDES.length].src;
  }, [index]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go(index + 1);
      if (e.key === "ArrowLeft") go(index - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, go]);

  const slide = SLIDES[index];

  return (
    <section
      id="inicio"
      className="relative h-[100svh] min-h-[620px] w-full overflow-hidden"
      aria-roledescription="carrossel"
    >
      {SLIDES.map((s, i) => (
        <div
          key={s.src}
          className="wk-slide"
          data-active={i === index}
          style={{ ["--dur" as string]: `${SLIDE_DURATION_MS}ms` }}
          aria-hidden={i !== index}
        >
          <img
            src={s.src}
            alt=""
            style={{ objectPosition: s.focus }}
            loading={i === 0 ? "eager" : "lazy"}
            fetchPriority={i === 0 ? "high" : "low"}
          />
        </div>
      ))}

      <div className="wk-vignette pointer-events-none" />
      <div className="wk-grain pointer-events-none" />

      <div className="relative z-10 flex h-full flex-col justify-end pb-10 sm:pb-14">
        <div className="wk-shell w-full">
          <div className="grid items-end gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div key={`e-${index}`} className="mb-5 flex flex-wrap items-center gap-3">
                <span
                  className="wk-sticker wk-accent-t"
                  style={{
                    background: "var(--accent)",
                    color: "var(--accent-ink)",
                  }}
                >
                  Estúdio criativo
                </span>
                <p
                  className="wk-eyebrow wk-accent-t"
                  style={{ color: "var(--accent)" }}
                >
                  {slide.eyebrow}
                </p>
              </div>

              <h1
                key={`t-${index}`}
                className="wk-display text-[clamp(1.75rem,5.4vw,4.6rem)]"
              >
                {slide.title.map((line, li) => (
                  <span className="wk-line-mask" key={line}>
                    <span style={{ ["--d" as string]: `${li * 110}ms` }}>
                      {li === slide.title.length - 1 ? (
                        <em
                          className="wk-accent-t not-italic"
                          style={{ color: "var(--accent)" }}
                        >
                          {line}
                        </em>
                      ) : li === 1 ? (
                        <em className="wk-outline not-italic">{line}</em>
                      ) : (
                        line
                      )}
                    </span>
                  </span>
                ))}
              </h1>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#contacto"
                  className="wk-display wk-accent-t group inline-flex items-center gap-2 px-7 py-4 text-[13px]"
                  style={{
                    background: "var(--accent)",
                    color: "var(--accent-ink)",
                    boxShadow: "0 18px 50px -18px var(--accent)",
                  }}
                >
                  Começar um projecto
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
                <a
                  href="#trabalho"
                  className="wk-display inline-flex items-center gap-2 border-2 border-white/30 px-7 py-4 text-[13px] text-white/90 backdrop-blur-sm transition-colors hover:bg-white/10"
                >
                  Ver trabalho
                </a>
              </div>
            </div>

            {/* HUD do carrossel */}
            <div className="lg:col-span-4 lg:justify-self-end">
              <div className="flex items-end justify-between gap-6 lg:flex-col lg:items-end">
                <p
                  key={`c-${index}`}
                  className="wk-tag text-sm text-white/65"
                >
                  {slide.caption}
                </p>

                <div className="flex items-center gap-4">
                  <span className="wk-display text-2xl">
                    <span
                      className="wk-accent-t"
                      style={{ color: "var(--accent)" }}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="text-white/35">
                      /{String(SLIDES.length).padStart(2, "0")}
                    </span>
                  </span>
                  <button
                    type="button"
                    onClick={() => setPaused((p) => !p)}
                    aria-label={paused ? "Retomar carrossel" : "Pausar carrossel"}
                    className="flex h-9 w-9 items-center justify-center border border-white/25 text-white/80 transition-colors hover:bg-white/10"
                  >
                    {paused ? (
                      <Play className="h-3.5 w-3.5" />
                    ) : (
                      <Pause className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>
              </div>

              <div className="mt-5 flex gap-2 lg:justify-end">
                {SLIDES.map((s, i) => (
                  <button
                    key={s.src}
                    type="button"
                    onClick={() => go(i)}
                    aria-label={`Ir para o slide ${i + 1}`}
                    aria-current={i === index}
                    className="group relative h-[3px] w-14 overflow-hidden bg-white/20"
                  >
                    <span
                      className="wk-accent-t absolute inset-y-0 left-0 block"
                      style={{
                        background: "var(--accent)",
                        width:
                          i < index
                            ? "100%"
                            : i === index
                              ? `${Math.min(100, progress * 100)}%`
                              : "0%",
                      }}
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="wk-eyebrow mt-10 flex items-center gap-3 border-t border-white/10 pt-6 text-white/45">
            <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
            Scroll
          </div>
        </div>
      </div>
    </section>
  );
}
