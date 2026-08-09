import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  Check,
  Clock,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Sparkles,
} from "lucide-react";
import { SiBehance, SiInstagram, SiVimeo, SiWhatsapp } from "react-icons/si";
import { FaLinkedinIn } from "react-icons/fa6";
import { useCreateLead } from "../queries/leads";

const SERVICES = [
  "Identidade visual",
  "Motion & vídeo",
  "Fotografia",
  "Campanha",
  "Outro",
];
const BUDGETS = ["< 2k €", "2k – 5k €", "5k – 15k €", "15k € +", "A definir"];

const SOCIALS = [
  { icon: SiInstagram, label: "Instagram", href: "https://instagram.com" },
  { icon: SiBehance, label: "Behance", href: "https://behance.net" },
  { icon: FaLinkedinIn, label: "LinkedIn", href: "https://linkedin.com" },
  { icon: SiVimeo, label: "Vimeo", href: "https://vimeo.com" },
];

/** Botão que segue o cursor — sensação "magnética". */
function MagneticButton({
  children,
  disabled,
  type = "button",
}: {
  children: React.ReactNode;
  disabled?: boolean;
  type?: "button" | "submit";
}) {
  const ref = useRef<HTMLButtonElement>(null);

  const move = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - (r.left + r.width / 2)) * 0.22;
    const y = (e.clientY - (r.top + r.height / 2)) * 0.32;
    el.style.transform = `translate(${x}px, ${y}px)`;
  };
  const reset = () => {
    const el = ref.current;
    if (el) el.style.transform = "translate(0,0)";
  };

  return (
    <button
      ref={ref}
      type={type}
      disabled={disabled}
      onMouseMove={move}
      onMouseLeave={reset}
      className="wk-display wk-accent-t group relative flex w-full items-center justify-center gap-2.5 overflow-hidden px-8 py-5 text-[13px] transition-transform duration-300 ease-out disabled:opacity-60"
      style={{
        background: "var(--accent)",
        color: "var(--accent-ink)",
        boxShadow: "0 24px 70px -24px var(--accent)",
      }}
    >
      <span className="wk-shine pointer-events-none absolute inset-0" />
      <span className="relative flex items-center gap-2.5">{children}</span>
    </button>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="wk-eyebrow mb-2.5 flex items-center justify-between text-white/45">
        {label}
        {error && <span style={{ color: "#ff5c5c" }}>{error}</span>}
      </span>
      {children}
    </label>
  );
}

const inputCls =
  "w-full border-b-2 border-white/15 bg-transparent py-3.5 text-[15px] outline-none transition-colors duration-300 placeholder:text-white/25 focus:border-[var(--accent)]";

export function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    service: SERVICES[0],
    budget: BUDGETS[1],
    message: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);
  const create = useCreateLead();
  const sectionRef = useRef<HTMLElement>(null);
  const [spot, setSpot] = useState({ x: 50, y: 50 });

  /* Luz que segue o rato dentro da secção. */
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const onMove = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      setSpot({
        x: ((e.clientX - r.left) / r.width) * 100,
        y: ((e.clientY - r.top) / r.height) * 100,
      });
    };
    el.addEventListener("mousemove", onMove);
    return () => el.removeEventListener("mousemove", onMove);
  }, []);

  const set = (k: string, v: string) => {
    setForm((f) => ({ ...f, [k]: v }));
    setErrors((e) => ({ ...e, [k]: "" }));
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (form.name.trim().length < 2) next.name = "obrigatório";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
      next.email = "email inválido";
    if (form.message.trim().length < 10) next.message = "mín. 10 caracteres";
    setErrors(next);
    if (Object.keys(next).length) return;

    create.mutate(
      {
        name: form.name.trim(),
        email: form.email.trim(),
        service: form.service,
        budget: form.budget,
        message: form.message.trim(),
      },
      { onSuccess: () => setDone(true) },
    );
  };

  return (
    <section
      ref={sectionRef}
      id="contacto"
      className="relative overflow-hidden border-t border-white/10"
    >
      {/* camadas de fundo animadas */}
      <div
        className="wk-accent-t pointer-events-none absolute inset-0 transition-[background] duration-500"
        style={{
          background: `radial-gradient(46% 60% at ${spot.x}% ${spot.y}%, var(--accent-soft) 0%, transparent 70%)`,
        }}
      />
      <div className="wk-blob wk-blob-a pointer-events-none absolute" />
      <div className="wk-blob wk-blob-b pointer-events-none absolute" />
      <div className="wk-grid-lines pointer-events-none absolute inset-0" />
      <div className="wk-grain pointer-events-none absolute inset-0" />

      <div className="wk-shell relative py-24 sm:py-32">
        <div className="grid gap-16 lg:grid-cols-[1.05fr_1fr] lg:gap-20">
          {/* ---------- lado esquerdo ---------- */}
          <div>
            <span
              className="wk-sticker wk-accent-t wk-wiggle"
              style={{ background: "var(--accent)", color: "var(--accent-ink)" }}
            >
              Vamos a isto
            </span>

            <h2 className="wk-display mt-7 text-[clamp(2rem,6vw,5rem)]">
              <span className="wk-line-mask">
                <span style={{ ["--d" as string]: "0ms" }}>Tens um</span>
              </span>
              <span className="wk-line-mask">
                <span style={{ ["--d" as string]: "110ms" }}>
                  <em className="wk-outline not-italic">projecto?</em>
                </span>
              </span>
              <span className="wk-line-mask">
                <span style={{ ["--d" as string]: "220ms" }}>
                  <em
                    className="wk-marker wk-accent-t not-italic"
                    style={{ color: "var(--accent-ink)" }}
                  >
                    Conta-nos.
                  </em>
                </span>
              </span>
            </h2>

            <p className="wk-rise mt-8 max-w-md text-[15px] leading-relaxed text-white/60">
              Respondemos em 24 horas úteis com uma primeira leitura do desafio e
              um intervalo de orçamento. Sem compromisso, sem guião de vendas.
            </p>

            {/* contactos */}
            <div className="mt-11 space-y-px border border-white/10 bg-white/10">
              {[
                { icon: Mail, label: "ola@walk.studio", href: "mailto:ola@walk.studio" },
                { icon: Phone, label: "+351 910 000 000", href: "tel:+351910000000" },
                {
                  icon: SiWhatsapp,
                  label: "WhatsApp direto",
                  href: "https://wa.me/351910000000",
                },
              ].map((c) => (
                <a
                  key={c.label}
                  href={c.href}
                  className="group flex items-center gap-4 bg-[#09090d] px-5 py-4 transition-colors duration-300 hover:bg-[#101017]"
                >
                  <span
                    className="wk-accent-t flex h-9 w-9 shrink-0 items-center justify-center border transition-all duration-300 group-hover:scale-110"
                    style={{
                      borderColor: "var(--accent)",
                      color: "var(--accent)",
                    }}
                  >
                    <c.icon className="h-4 w-4" />
                  </span>
                  <span className="text-[15px] text-white/80 group-hover:text-white">
                    {c.label}
                  </span>
                  <ArrowRight className="ml-auto h-4 w-4 -translate-x-2 text-white/40 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" />
                </a>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3 text-[13px] text-white/45">
              <span className="flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5" /> Lisboa, PT
              </span>
              <span className="flex items-center gap-2">
                <Clock className="h-3.5 w-3.5" /> Seg–Sex · 09h–19h
              </span>
              <span className="flex items-center gap-2">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#3ddc84] opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#3ddc84]" />
                </span>
                Aceitamos projectos
              </span>
            </div>

            {/* redes */}
            <div className="mt-9 flex gap-2.5">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.label}
                  className="wk-accent-t group flex h-11 w-11 items-center justify-center border border-white/15 text-white/60 transition-all duration-300 hover:-translate-y-1 hover:text-[var(--accent-ink)]"
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = "var(--accent)";
                    e.currentTarget.style.borderColor = "var(--accent)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = "transparent";
                    e.currentTarget.style.borderColor = "rgba(255,255,255,0.15)";
                  }}
                >
                  <s.icon className="h-[18px] w-[18px]" />
                </a>
              ))}
            </div>
          </div>

          {/* ---------- formulário ---------- */}
          <div className="relative">
            <div
              className="wk-accent-t relative border border-white/12 bg-[rgba(10,10,14,0.72)] p-7 backdrop-blur-xl sm:p-9"
              style={{ boxShadow: "0 40px 120px -50px var(--accent)" }}
            >
              {/* cantos */}
              {["-top-px -left-px", "-top-px -right-px", "-bottom-px -left-px", "-bottom-px -right-px"].map(
                (pos) => (
                  <span
                    key={pos}
                    className={`wk-accent-t absolute ${pos} h-4 w-4 border-2`}
                    style={{ borderColor: "var(--accent)" }}
                  />
                ),
              )}

              {done ? (
                <div className="flex flex-col items-center py-16 text-center">
                  <span
                    className="wk-accent-t wk-pop-in flex h-20 w-20 items-center justify-center rounded-full"
                    style={{
                      background: "var(--accent)",
                      color: "var(--accent-ink)",
                    }}
                  >
                    <Check className="h-9 w-9" strokeWidth={3} />
                  </span>
                  <h3 className="wk-display mt-8 text-xl">Recebido!</h3>
                  <p className="mt-4 max-w-xs text-[15px] text-white/60">
                    Obrigado, {form.name.split(" ")[0]}. Respondemos para{" "}
                    <span className="text-white">{form.email}</span> em 24 horas
                    úteis.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setDone(false);
                      setForm({
                        name: "",
                        email: "",
                        service: SERVICES[0],
                        budget: BUDGETS[1],
                        message: "",
                      });
                    }}
                    className="wk-tag mt-8 text-sm text-white/50 underline hover:text-white"
                  >
                    enviar outro pedido
                  </button>
                </div>
              ) : (
                <form onSubmit={submit} className="space-y-7">
                  <div className="flex items-center gap-2.5">
                    <Sparkles
                      className="wk-accent-t h-4 w-4"
                      style={{ color: "var(--accent)" }}
                    />
                    <p className="wk-display text-[13px]">Briefing rápido</p>
                    <span className="wk-tag ml-auto text-xs text-white/35">
                      ~40 segundos
                    </span>
                  </div>

                  <Field label="Como te chamas?" error={errors.name}>
                    <input
                      value={form.name}
                      onChange={(e) => set("name", e.target.value)}
                      placeholder="O teu nome"
                      className={inputCls}
                    />
                  </Field>

                  <Field label="Email" error={errors.email}>
                    <input
                      value={form.email}
                      onChange={(e) => set("email", e.target.value)}
                      placeholder="tu@empresa.com"
                      className={inputCls}
                    />
                  </Field>

                  <div>
                    <span className="wk-eyebrow mb-3 block text-white/45">
                      O que precisas?
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {SERVICES.map((s) => (
                        <button
                          key={s}
                          type="button"
                          onClick={() => set("service", s)}
                          className="wk-accent-t border px-3.5 py-2 text-[13px] transition-all duration-200"
                          style={
                            form.service === s
                              ? {
                                  borderColor: "var(--accent)",
                                  background: "var(--accent)",
                                  color: "var(--accent-ink)",
                                }
                              : {
                                  borderColor: "rgba(255,255,255,0.15)",
                                  color: "rgba(245,245,247,0.6)",
                                }
                          }
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <span className="wk-eyebrow mb-3 block text-white/45">
                      Orçamento
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {BUDGETS.map((b) => (
                        <button
                          key={b}
                          type="button"
                          onClick={() => set("budget", b)}
                          className="wk-accent-t border px-3.5 py-2 text-[13px] transition-all duration-200"
                          style={
                            form.budget === b
                              ? {
                                  borderColor: "var(--accent)",
                                  background: "var(--accent)",
                                  color: "var(--accent-ink)",
                                }
                              : {
                                  borderColor: "rgba(255,255,255,0.15)",
                                  color: "rgba(245,245,247,0.6)",
                                }
                          }
                        >
                          {b}
                        </button>
                      ))}
                    </div>
                  </div>

                  <Field label="Conta-nos a ideia" error={errors.message}>
                    <textarea
                      value={form.message}
                      onChange={(e) => set("message", e.target.value)}
                      rows={4}
                      placeholder="O que queres construir, para quem e até quando…"
                      className={`${inputCls} resize-none`}
                    />
                  </Field>

                  <MagneticButton type="submit" disabled={create.isPending}>
                    {create.isPending ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" /> A enviar…
                      </>
                    ) : (
                      <>
                        Enviar briefing
                        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                      </>
                    )}
                  </MagneticButton>

                  {create.isError && (
                    <p className="text-center text-[13px]" style={{ color: "#ff5c5c" }}>
                      Algo falhou ao enviar. Tenta de novo ou escreve para
                      ola@walk.studio.
                    </p>
                  )}
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
