import Link from "next/link";
import Image from "next/image";
import type { Project } from "@/lib/projects";
import ProjectVideo from "./ProjectVideo";

interface Props {
  project: Project;
  priority?: boolean;
}

export default function ProjectCard({ project, priority = false }: Props) {
  const isContain = project.imageFit === "contain";

  return (
    <Link href={`/work/${project.slug}`} className="work-card group">
      {project.demoVideo ? (
        <div
          className="work-media relative"
          style={{ background: "#eef3ef" }}
        >
          <ProjectVideo
            src={project.demoVideo}
            poster={project.heroImage || undefined}
            title={project.title}
            className="w-full h-full object-contain"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        </div>
      ) : project.heroImage ? (
        <div
          className="work-media relative"
          style={isContain ? { background: "#ffffff" } : undefined}
        >
          <Image
            src={project.heroImage}
            alt={project.title}
            fill
            priority={priority}
            className="img"
            style={{
              objectFit: isContain ? "contain" : "cover",
              objectPosition: isContain ? "center" : "top center",
              padding: isContain ? "12px" : undefined,
            }}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        </div>
      ) : (
        <div className="work-media work-wip relative">
          <div className="work-wip-inner">
            <span className="work-wip-name">{project.title}</span>
            <span className="work-wip-tag">
              {project.subtitle || project.category}
            </span>
          </div>
        </div>
      )}

      <div className="work-meta">
        <div>
          <h3 className="work-title">{project.title}</h3>
          <p className="work-cat">{project.category} · {project.year}</p>
        </div>
        <div className="work-arrow">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="7" y1="17" x2="17" y2="7"></line>
            <polyline points="7 7 17 7 17 17"></polyline>
          </svg>
        </div>
      </div>
    </Link>
  );
}
