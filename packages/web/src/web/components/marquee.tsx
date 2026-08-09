import {
  Box,
  Camera,
  Clapperboard,
  Layers,
  Megaphone,
  MousePointerClick,
  PenTool,
  Sparkles,
  SprayCan,
  Type,
  Wand2,
  Zap,
} from "lucide-react";

const ITEMS = [
  { icon: SprayCan, label: "Branding" },
  { icon: PenTool, label: "Direção de arte" },
  { icon: Clapperboard, label: "Motion design" },
  { icon: Camera, label: "Fotografia" },
  { icon: Megaphone, label: "Campanhas" },
  { icon: Sparkles, label: "Social media" },
  { icon: MousePointerClick, label: "Web design" },
  { icon: Wand2, label: "Pós-produção" },
  { icon: Box, label: "3D" },
  { icon: Type, label: "Tipografia" },
  { icon: Layers, label: "Ilustração" },
  { icon: Zap, label: "Ativações" },
];

export function Marquee() {
  const items = [...ITEMS, ...ITEMS];
  return (
    <div className="wk-marquee-wrap relative overflow-hidden border-y border-white/10 bg-[#09090d] py-5">
      {/* fade nas pontas */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#09090d] to-transparent sm:w-28" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#09090d] to-transparent sm:w-28" />

      <div className="wk-marquee">
        {items.map((it, i) => (
          <span
            key={`${it.label}-${i}`}
            className="group flex shrink-0 items-center gap-8 px-7"
          >
            <span className="flex items-center gap-2.5">
              <it.icon
                className="wk-accent-t h-[18px] w-[18px] shrink-0 transition-transform duration-300 group-hover:scale-125 group-hover:-rotate-6"
                style={{ color: "var(--accent)" }}
                strokeWidth={2}
              />
              <span className="wk-display text-[13px] whitespace-nowrap text-white/70 transition-colors duration-300 group-hover:text-white">
                {it.label}
              </span>
            </span>
            <span className="h-3.5 w-px shrink-0 bg-white/15" />
          </span>
        ))}
      </div>
    </div>
  );
}
