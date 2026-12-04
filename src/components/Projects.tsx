import ProjectCard from "./ProjectCard";
import Reveal from "./Reveal";
import { projects } from "@/data/projects";

export default function Projects() {
  return (
    <section id="projects" className="py-24 relative z-10 px-6">
      <div className="max-w-5xl mx-auto">
        <Reveal className="mb-12">
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight mb-2">
            Featured <span className="text-accent">Projects</span>
          </h2>
          <p className="text-muted text-sm max-w-xl">
            Proyek pilihan yang menunjukkan proses berpikir dari desain sampai eksekusi, bukan sekadar daftar repositori.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {projects.map((project, idx) => (
            <Reveal key={project.slug} delay={idx * 0.1} className={project.featured ? "md:col-span-3" : undefined}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
