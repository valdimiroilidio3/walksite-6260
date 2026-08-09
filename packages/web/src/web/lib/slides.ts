import type { Palette } from "./palette";

export type Slide = {
  src: string;
  /** foco do object-position em ecrãs estreitos */
  focus: string;
  eyebrow: string;
  title: string[];
  caption: string;
  /** paleta inicial para o primeiro paint; refinada em runtime pelo extractor */
  seed: Palette;
};

export const SLIDE_DURATION_MS = 20_000;

export const SLIDES: Slide[] = [
  {
    src: "/images/hero/hero-1.jpg",
    focus: "50% 45%",
    eyebrow: "Direção criativa",
    title: ["Marcas que", "não passam", "despercebidas"],
    caption: "Identidade visual · Campanhas",
    seed: {
      accent: "#5a1fff",
      accent2: "#9a6bff",
      ink: "#ffffff",
      soft: "rgba(90, 31, 255, 0.16)",
    },
  },
  {
    src: "/images/hero/hero-2.jpg",
    focus: "50% 40%",
    eyebrow: "Conteúdo e movimento",
    title: ["Energia que", "se vê à", "primeira"],
    caption: "Vídeo · Motion design",
    seed: {
      accent: "#c9e21a",
      accent2: "#f4ff4f",
      ink: "#08080b",
      soft: "rgba(201, 226, 26, 0.16)",
    },
  },
  {
    src: "/images/hero/hero-3.jpg",
    focus: "50% 42%",
    eyebrow: "Arte digital",
    title: ["Cor com", "intenção,", "não decoração"],
    caption: "Fotografia · Pós-produção",
    seed: {
      accent: "#ff2f6d",
      accent2: "#ff8a1f",
      ink: "#08080b",
      soft: "rgba(255, 47, 109, 0.16)",
    },
  },
];
