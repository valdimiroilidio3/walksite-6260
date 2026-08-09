import { ArrowUpRight, Camera, Palette, Sparkles, Video } from "lucide-react";
import { Link } from "wouter";
import { Logo } from "./logo";

function SectionHead({
  eyebrow,
  title,
  desc,
}: {
  eyebrow: string;
  title: string;
  desc?: string;
}) {
  return (
    <div className="wk-rise max-w-3xl">
      <p
        className="wk-eyebrow wk-accent-t mb-4"
        style={{ color: "var(--accent)" }}
      >
        {eyebrow}
      </p>
      <h2 className="wk-display text-[clamp(1.5rem,4vw,3.1rem)]">{title}</h2>
      {desc && <p className="mt-5 text-base text-white/60 sm:text-lg">{desc}</p>}
    </div>
  );
}

const SERVICES = [
  {
    icon: Palette,
    title: "Identidade visual",
    body: "Logótipo, sistema de cor, tipografia e manual de marca. Uma base coerente que aguenta qualquer canal.",
    tags: ["Logo", "Guidelines", "Naming"],
  },
  {
    icon: Video,
    title: "Motion & vídeo",
    body: "Peças curtas pensadas para o feed: ritmo, corte e som que prendem nos primeiros dois segundos.",
    tags: ["Reels", "Spots", "3D"],
  },
  {
    icon: Camera,
    title: "Fotografia",
    body: "Produto, editorial e lifestyle. Da direção de arte à pós-produção final, com cor tratada à mão.",
    tags: ["Estúdio", "Produto", "Retoque"],
  },
  {
    icon: Sparkles,
    title: "Campanhas",
    body: "Conceito, key visual e desdobramento completo para digital, exterior e ponto de venda.",
    tags: ["Conceito", "Digital", "OOH"],
  },
];

export function Services() {
  return (
    <section id="servicos" className="wk-shell py-24 sm:py-32">
      <SectionHead
        eyebrow="O que fazemos"
        title="Quatro frentes, um só padrão de exigência."
        desc="Trabalhamos em ciclos curtos e mostramos resultado cedo. Sem apresentações intermináveis, sem surpresas no orçamento."
      />

      <div className="mt-14 grid gap-px border border-white/10 bg-white/10 sm:grid-cols-2">
        {SERVICES.map((s, i) => (
          <article
            key={s.title}
            className="wk-rise group relative bg-[#0b0b10] p-8 transition-colors hover:bg-[#101017] sm:p-10"
            style={{ transitionDelay: `${i * 70}ms` }}
          >
            <span
              className="wk-accent-t absolute inset-x-0 top-0 h-px scale-x-0 transition-transform duration-500 group-hover:scale-x-100"
              style={{ background: "var(--accent)", transformOrigin: "left" }}
            />
            <s.icon
              className="wk-accent-t h-6 w-6"
              style={{ color: "var(--accent)" }}
            />
            <h3 className="wk-display mt-8 text-lg sm:text-xl">{s.title}</h3>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-white/55">
              {s.body}
            </p>
            <div className="mt-7 flex flex-wrap gap-2">
              {s.tags.map((t) => (
                <span
                  key={t}
                  className="wk-tag border border-white/15 px-3 py-1 text-xs text-white/55"
                >
                  {t}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

const WORK = [
  {
    img: "/images/hero/hero-1.jpg",
    name: "Neon Circuit",
    kind: "Identidade + campanha",
    span: "lg:col-span-7",
  },
  {
    img: "/images/hero/hero-3.jpg",
    name: "Solar Bloom",
    kind: "Direção de arte",
    span: "lg:col-span-5",
  },
  {
    img: "/images/hero/hero-4.jpg",
    name: "Vertigo",
    kind: "Motion + 3D",
    span: "lg:col-span-5",
  },
  {
    img: "/images/hero/hero-2.jpg",
    name: "Field Notes",
    kind: "Editorial",
    span: "lg:col-span-7",
  },
];

export function Work() {
  return (
    <section id="trabalho" className="wk-shell py-24 sm:py-32">
      <div className="flex flex-wrap items-end justify-between gap-8">
        <SectionHead eyebrow="Selecção" title="Trabalho recente." />
        <Link
          href="/portfolio"
          className="wk-rise wk-underline inline-flex items-center gap-2 pb-1 text-sm font-medium text-white/70 hover:text-white"
        >
          Ver portefólio completo <ArrowUpRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="mt-14 grid gap-5 lg:grid-cols-12">
        {WORK.map((w, i) => (
          <a
            key={w.name}
            href="#contacto"
            className={`wk-rise group relative block overflow-hidden ${w.span}`}
            style={{ transitionDelay: `${i * 80}ms` }}
          >
            <div className="aspect-[16/11] w-full overflow-hidden bg-[#0b0b10]">
              <img
                src={w.img}
                alt={w.name}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-105"
              />
            </div>
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07070a] via-transparent to-transparent" />
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6">
              <div>
                <p className="wk-eyebrow text-white/55">{w.kind}</p>
                <h3 className="wk-display mt-2 text-base sm:text-xl">{w.name}</h3>
              </div>
              <span
                className="wk-accent-t flex h-10 w-10 shrink-0 translate-y-2 items-center justify-center opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100"
                style={{
                  background: "var(--accent)",
                  color: "var(--accent-ink)",
                }}
              >
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}

const STEPS = [
  {
    n: "01",
    t: "Descoberta",
    d: "Uma call de 45 minutos para perceber o negócio, o público e o que já foi tentado.",
  },
  {
    n: "02",
    t: "Território",
    d: "Duas direções visuais distintas. Escolhes uma, refinamos até estar afinada.",
  },
  {
    n: "03",
    t: "Produção",
    d: "Execução em sprints semanais com entregas visíveis a cada sexta-feira.",
  },
  {
    n: "04",
    t: "Lançamento",
    d: "Ficheiros organizados, manual de uso e acompanhamento nos primeiros 30 dias.",
  },
];

export function Process() {
  return (
    <section id="processo" className="border-y border-white/10 bg-[#0a0a0e]">
      <div className="wk-shell py-24 sm:py-32">
        <SectionHead
          eyebrow="Como trabalhamos"
          title="Um processo curto e sem ruído."
        />
        <div className="mt-14 grid gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s, i) => (
            <div
              key={s.n}
              className="wk-rise bg-[#0a0a0e] p-8"
              style={{ transitionDelay: `${i * 70}ms` }}
            >
              <span
                className="wk-display wk-accent-t text-4xl"
                style={{ color: "var(--accent)" }}
              >
                {s.n}
              </span>
              <h3 className="wk-display mt-6 text-base">{s.t}</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/55">{s.d}</p>
            </div>
          ))}
        </div>

        <div className="wk-rise mt-16 grid gap-10 border-t border-white/10 pt-12 sm:grid-cols-3">
          {[
            ["120+", "projectos entregues"],
            ["9 anos", "de estúdio"],
            ["4 países", "onde já operámos"],
          ].map(([big, small]) => (
            <div key={big}>
              <p
                className="wk-display wk-accent-t text-[clamp(1.7rem,3.6vw,2.8rem)]"
                style={{ color: "var(--accent)" }}
              >
                {big}
              </p>
              <p className="mt-2 text-sm text-white/55">{small}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-white/10">
      <div className="wk-shell flex flex-col gap-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <a href="/" className="shrink-0">
          <Logo className="h-6" />
        </a>
        <nav className="flex flex-wrap gap-6 text-sm text-white/55">
          {["Instagram", "Behance", "LinkedIn", "Vimeo"].map((s) => (
            <a key={s} href="#inicio" className="wk-underline pb-0.5 hover:text-white">
              {s}
            </a>
          ))}
        </nav>
        <p className="text-xs text-white/35">
          © {new Date().getFullYear()} WALK. Lisboa, Portugal.
        </p>
      </div>
    </footer>
  );
}
