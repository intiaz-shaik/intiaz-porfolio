import { useRevealObserver, useSmoothScroll } from "@/hooks/useScrollFx";
import { ReticleCursor } from "@/components/Fx";
import Nav from "@/components/Nav";
import Hud from "@/components/Hud";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Work from "@/components/Work";
import Certifications from "@/components/Certifications";
import Skills from "@/components/Skills";
import Contact, { Footer } from "@/components/Contact";

export default function Home() {
  useSmoothScroll();
  useRevealObserver();

  return (
    <div className="relative min-h-screen bg-background">
      <div className="grain-overlay" />
      <ReticleCursor />
      <Nav />
      <Hud />
      <main>
        <Hero />
        <About />
        <Experience />
        <Work />
        <Certifications />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
