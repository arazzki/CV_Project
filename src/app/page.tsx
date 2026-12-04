import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Certifications from "@/components/Certifications";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import LogoLoop from "@/components/LogoLoop";
import { skillGroups } from "@/data/skills";

const loopItems = skillGroups
  .flatMap((group) => group.items)
  .map((name) => ({
    node: <span className="text-muted font-mono font-bold text-sm px-4 uppercase tracking-widest">{name}</span>,
  }));

export default function Home() {
  return (
    <main className="relative min-h-screen selection:bg-accent/20 overflow-x-hidden">
      <Navbar />
      <div id="content" tabIndex={-1} className="outline-none">
        <Hero />
        <div className="w-full py-5 border-y border-surface-border bg-white/[0.01]">
          <LogoLoop logos={loopItems} speed={60} gap={32} logoHeight={16} ariaLabel="Teknologi yang dipakai" />
        </div>

        <Projects />
        <Experience />
        <Skills />
        <Certifications />
        <Contact />
      </div>

      <footer className="py-8 text-center text-muted text-sm border-t border-surface-border mt-8">
        <p>
          © {new Date().getFullYear()} Muhammad Ariq Azzaki
        </p>
      </footer>
    </main>
  );
}
