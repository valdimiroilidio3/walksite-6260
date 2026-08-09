export type Style =
  | "Graffiti"
  | "Minimal"
  | "Abstrato"
  | "Tipografia"
  | "Retrato"
  | "3D";

export type ColorTag =
  | "Roxo"
  | "Azul"
  | "Verde"
  | "Vermelho"
  | "Rosa"
  | "Dourado"
  | "Preto";

export type Project = {
  slug: string;
  title: string;
  img: string;
  /** cor dominante da própria arte — usada no glow do card */
  glow: string;
  year: number;
  client: string;
  styles: Style[];
  colors: ColorTag[];
  /** destaque na grelha (ocupa 2 colunas) */
  wide?: boolean;
};

export const STYLES: Style[] = [
  "Graffiti",
  "Minimal",
  "Abstrato",
  "Tipografia",
  "Retrato",
  "3D",
];

export const COLORS: { tag: ColorTag; hex: string }[] = [
  { tag: "Roxo", hex: "#8b2bff" },
  { tag: "Azul", hex: "#2c9bff" },
  { tag: "Verde", hex: "#a8e01d" },
  { tag: "Vermelho", hex: "#e0332f" },
  { tag: "Rosa", hex: "#ff2f8e" },
  { tag: "Dourado", hex: "#e0a52f" },
  { tag: "Preto", hex: "#3a3a44" },
];

export const PROJECTS: Project[] = [
  {
    slug: "chaos-system",
    title: "Chaos System",
    img: "/images/work/chaos-system.png",
    glow: "#5e2cbe",
    year: 2026,
    client: "Riot Collective",
    styles: ["Graffiti", "Abstrato"],
    colors: ["Roxo", "Preto"],
    wide: true,
  },
  {
    slug: "eternal-mind",
    title: "Eternal Mind",
    img: "/images/work/eternal-mind.png",
    glow: "#73d1df",
    year: 2026,
    client: "Nova Records",
    styles: ["Abstrato", "Retrato"],
    colors: ["Azul", "Preto"],
  },
  {
    slug: "bloodline",
    title: "Bloodline",
    img: "/images/work/bloodline.png",
    glow: "#be2c40",
    year: 2025,
    client: "Kin Apparel",
    styles: ["Graffiti", "Tipografia"],
    colors: ["Vermelho", "Preto"],
  },
  {
    slug: "toxic-mode",
    title: "Toxic Mode",
    img: "/images/work/toxic-mode.png",
    glow: "#d3ea23",
    year: 2025,
    client: "Hazard Club",
    styles: ["Graffiti", "3D"],
    colors: ["Verde", "Preto"],
  },
  {
    slug: "no-love",
    title: "No Love",
    img: "/images/work/no-love.png",
    glow: "#bf2b62",
    year: 2025,
    client: "Late Night Tapes",
    styles: ["Graffiti", "Tipografia"],
    colors: ["Rosa", "Vermelho"],
  },
  {
    slug: "air-walk",
    title: "Air Walk",
    img: "/images/work/air-walk.png",
    glow: "#29c4d2",
    year: 2025,
    client: "Stride Co.",
    styles: ["3D", "Minimal"],
    colors: ["Azul"],
    wide: true,
  },
  {
    slug: "focus-discipline",
    title: "Focus Discipline",
    img: "/images/work/focus-discipline.png",
    glow: "#2c57be",
    year: 2024,
    client: "Method Gym",
    styles: ["Minimal", "Tipografia"],
    colors: ["Azul", "Preto"],
  },
  {
    slug: "vision-gold",
    title: "Vision Gold",
    img: "/images/work/vision-gold.png",
    glow: "#cc922f",
    year: 2024,
    client: "Aurea",
    styles: ["Tipografia", "Graffiti"],
    colors: ["Dourado", "Preto"],
  },
  {
    slug: "rei-das-sombras",
    title: "Rei das Sombras",
    img: "/images/work/rei-das-sombras.png",
    glow: "#2c67be",
    year: 2024,
    client: "Sombra Lisboa",
    styles: ["Retrato", "Abstrato"],
    colors: ["Roxo", "Azul"],
  },
  {
    slug: "dark-essence",
    title: "Dark Essence",
    img: "/images/work/dark-essence.png",
    glow: "#7c40d2",
    year: 2023,
    client: "Void Parfum",
    styles: ["Abstrato", "Minimal"],
    colors: ["Preto", "Roxo"],
  },
];
