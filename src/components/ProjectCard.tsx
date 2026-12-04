import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Spotlight } from "@/components/ui/spotlight";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";

export default function ProjectCard({ project }: { project: Project }) {
  const { title, category, description, tags, icon: Icon, githubUrl, image, featured } = project;

  return (
    <article
      data-testid="project-card"
      className={cn(
        "glass relative h-full overflow-hidden rounded-2xl flex flex-col group transition-colors hover:border-accent/30 focus-within:border-accent",
        featured && "md:flex-row",
      )}
    >
      {/* The component's own gradient relies on a variable Tailwind 4 does not set, so it is replaced here. */}
      <Spotlight
        size={featured ? 360 : 260}
        className="z-[1] bg-[radial-gradient(circle_at_center,color-mix(in_srgb,var(--accent)_30%,transparent),transparent_70%)]"
      />

      <div
        className={cn(
          "relative flex items-center justify-center bg-accent-dim border-surface-border border-b h-36",
          featured && "md:h-auto md:min-h-64 md:w-1/2 md:border-b-0 md:border-r",
        )}
      >
        {image ? (
          <Image src={image} alt="" fill sizes={featured ? "(min-width: 768px) 480px, 100vw" : "(min-width: 768px) 320px, 100vw"} className="object-cover" />
        ) : (
          <Icon size={featured ? 72 : 48} className="text-accent/70 group-hover:text-accent transition-colors" aria-hidden="true" />
        )}
      </div>

      <div className={cn("relative flex flex-1 flex-col p-6", featured && "md:p-8 md:justify-center")}>
        <p className="text-xs font-mono uppercase tracking-wider text-accent mb-2">
          {featured ? `Unggulan · ${category}` : category}
        </p>
        <h3 className={cn("flex items-center justify-between gap-3 font-bold text-text mb-2", featured ? "text-2xl" : "text-lg")}>
          {title}
          {githubUrl && <ArrowUpRight size={18} className="shrink-0 text-muted group-hover:text-accent transition-colors" aria-hidden="true" />}
        </h3>
        <p className="text-muted text-sm leading-relaxed">{description}</p>
        <ul className="flex flex-wrap gap-1.5 mt-auto pt-5">
          {tags.map((tag) => (
            <li key={tag} className="text-xs font-mono text-muted bg-white/5 px-2 py-1 rounded-md border border-surface-border">
              {tag}
            </li>
          ))}
        </ul>
      </div>

      {/* One link covering the whole card. */}
      {githubUrl && (
        <a
          href={githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Lihat ${title} di GitHub`}
          className="absolute inset-0 z-10 rounded-2xl"
        />
      )}
    </article>
  );
}
