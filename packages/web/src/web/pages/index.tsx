import { Navbar } from "../components/navbar";
import { HeroCarousel } from "../components/hero-carousel";
import { Footer, Process, Services, Work } from "../components/sections";
import { Marquee } from "../components/marquee";
import { Contact } from "../components/contact";
import { useReveal } from "../hooks/use-reveal";

function Index() {
  useReveal();

  return (
    <div className="min-h-screen bg-[var(--wk-bg)] text-[var(--wk-text)]">
      <Navbar />
      <main>
        <HeroCarousel />
        <Marquee />
        <Services />
        <Work />
        <Process />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default Index;
