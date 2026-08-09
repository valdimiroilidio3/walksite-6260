import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Link } from "wouter";
import { Logo } from "./logo";

const LINKS = [
  { href: "/portfolio", label: "Portfólio" },
  { href: "#servicos", label: "Serviços" },
  { href: "#trabalho", label: "Trabalho" },
  { href: "#processo", label: "Processo" },
  { href: "#contacto", label: "Contacto" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("wk-noscroll", open);
    return () => document.body.classList.remove("wk-noscroll");
  }, [open]);

  return (
    <header
      className={`wk-accent-t fixed inset-x-0 top-0 z-50 ${
        scrolled
          ? "border-b border-white/10 bg-[rgba(7,7,10,0.72)] backdrop-blur-xl"
          : "border-b border-transparent"
      }`}
      style={
        scrolled ? { boxShadow: "0 1px 0 0 var(--accent-soft)" } : undefined
      }
    >
      <div className="wk-shell flex h-[72px] items-center justify-between">
        <a href="#inicio" className="shrink-0">
          <Logo className="h-6 sm:h-7" />
        </a>

        <nav className="hidden items-center gap-9 md:flex">
          {LINKS.map((l) =>
            l.href.startsWith("/") ? (
              <Link
                key={l.href}
                href={l.href}
                className="wk-display wk-underline py-1 text-[12px] text-white/70 transition-colors hover:text-white"
              >
                {l.label}
              </Link>
            ) : (
              <a
                key={l.href}
                href={l.href}
                className="wk-display wk-underline py-1 text-[12px] text-white/70 transition-colors hover:text-white"
              >
                {l.label}
              </a>
            ),
          )}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#contacto"
            className="wk-display wk-accent-t hidden px-5 py-2.5 text-[12px] md:inline-block"
            style={{ background: "var(--accent)", color: "var(--accent-ink)" }}
          >
            Falar connosco
          </a>
          <button
            type="button"
            className="md:hidden"
            aria-label="Abrir menu"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="wk-shell flex h-[calc(100svh-72px)] flex-col justify-center gap-6 border-t border-white/10 bg-[#07070a] md:hidden">
          {LINKS.map((l) =>
            l.href.startsWith("/") ? (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="wk-display text-2xl"
              >
                {l.label}
              </Link>
            ) : (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="wk-display text-2xl"
              >
                {l.label}
              </a>
            ),
          )}
          <a
            href="#contacto"
            onClick={() => setOpen(false)}
            className="wk-display wk-accent-t mt-4 inline-block w-fit px-7 py-4 text-[13px]"
            style={{ background: "var(--accent)", color: "var(--accent-ink)" }}
          >
            Falar connosco
          </a>
        </div>
      )}
    </header>
  );
}
