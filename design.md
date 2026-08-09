# WALK — Design System

## Conceito
Landing page escura, editorial e cinemática. O hero é um carrossel full-bleed que troca de slide a cada **20 segundos**. A cor de destaque do site é **extraída em runtime da imagem do slide activo** (canvas + análise de saturação/luminância) e aplicada via CSS variables com transição suave de 1.2s ao hero, navbar e botões principais.

## Cor
Base fixa (dark):
- `--bg`: #07070A
- `--surface`: #0E0E13
- `--border`: rgba(255,255,255,0.10)
- `--text`: #F5F5F7
- `--muted`: rgba(245,245,247,0.60)

Accent dinâmico (muda por slide, transição 1200ms):
- `--accent` — cor dominante vibrante da imagem
- `--accent-2` — cor secundária vibrante (usada em gradientes)
- `--accent-ink` — preto ou branco, escolhido por contraste WCAG contra `--accent`
- `--accent-soft` — accent a 14% para glows e fundos

Seeds por slide (paint instantâneo, refinados depois pelo extractor):
1. `hero-1.jpg` — azul/violeta `#4A03F0` / `#7A3BFF`
2. `hero-2.jpg` — amarelo/lima `#F4FF34` / `#8BBA06`
3. `hero-3.jpg` — rosa+laranja `#E8054F` / `#E86B06`
4. `hero-4.jpg` — magenta `#D817FF` / `#682CAC`

Onde o accent aparece: logo dot, hover da nav, botão primário, barra de progresso do carrossel, número do slide, glow do hero, sublinhados, ícones das secções, borda dos cards em hover, CTA final.

## Tipografia
- Display: **Bungee** (400) — letras de bloco de rua, sempre em caixa alta, tracking neutro
- Corpo: **Outfit** (500/600) — geométrica, jovem, line-height 1.65
- Eyebrow/tags: **Permanent Marker** — marcador de spray, usado em labels, captions e stickers

Escala hero: `clamp(1.75rem, 5.4vw, 4.6rem)` — Bungee é muito mais larga, por isso a escala é bem menor.

Recursos grafitados: `.wk-outline` (stencil vazado com text-stroke no accent), `.wk-marker` (realce pintado torto por trás do texto), `.wk-sticker` (etiqueta colada a -3°), `.wk-tag` (marcador à mão).

## Layout
- Container 1440px máx, padding lateral fluido `clamp(20px, 5vw, 72px)`
- Hero: 100svh, imagem full-bleed + vinheta radial + gradiente inferior; conteúdo alinhado em baixo à esquerda, HUD do carrossel em baixo à direita
- Grelhas assimétricas (7/5, 8/4), cards com cantos de 2px (não arredondados) para look editorial
- Mobile: 1 coluna, hero mantém 100svh com imagem em `object-position: center`

## Movimento
- Slide: cross-fade 1.2s + Ken Burns lento (scale 1.06 → 1.12 em 20s)
- Entrada: reveal escalonado por linhas de máscara (translateY + clip-path), 90ms de stagger
- Scroll: IntersectionObserver adiciona `.in` → fade/rise
- Marquee infinita para a faixa de serviços
- Respeita `prefers-reduced-motion`

## Componentes
Navbar flutuante com blur, HeroCarousel (autoplay 20s, dots, barra de progresso, setas, pausa em hover/tab oculta), MarqueeStrip, ServiceCard, WorkGrid, ProcessSteps, StatsRow, CTA final, Footer.
