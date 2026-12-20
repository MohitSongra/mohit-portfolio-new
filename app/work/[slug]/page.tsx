import { notFound } from "next/navigation";
import { projects } from "@/lib/projects";
import PasswordGate from "@/components/PasswordGate";
import ProjectVideo from "@/components/ProjectVideo";
import Link from "next/link";
import { Metadata } from "next";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const resolvedParams = await params;
  const project = projects.find((p) => p.slug === resolvedParams.slug);
  if (!project) return { title: "Not Found" };

  return {
    title: project.title,
    description: project.description,
  };
}

export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export default async function ProjectPage({ params }: Props) {
  const resolvedParams = await params;
  const project = projects.find((p) => p.slug === resolvedParams.slug);

  if (!project) notFound();

  const content = (
    <main
      className="min-h-screen px-6 py-32 md:px-16"
      style={{ background: "var(--bg)" }}
    >
      <div className="max-w-4xl mx-auto">
        <Link
          href="/work"
          className="inline-flex items-center gap-2 text-xs tracking-[0.2em] uppercase mb-16 transition-opacity hover:opacity-60"
          style={{ color: "var(--muted)", fontFamily: "var(--font-sans)" }}
        >
          ← Back to Work
        </Link>

        <header className="mb-16">
          <p
            className="text-xs tracking-[0.2em] uppercase mb-6"
            style={{ color: "var(--accent)", fontFamily: "var(--font-sans)" }}
          >
            {project.category} · {project.year}
          </p>
          <h1
            className="mb-6"
            style={{
              fontFamily: "var(--font-serif)",
              fontSize: "clamp(2.5rem, 5vw, 5rem)",
              lineHeight: 1.1,
              color: "var(--fg)",
            }}
          >
            {project.title}
          </h1>
          {project.subtitle && (
            <p
              className="text-xl italic mb-8"
              style={{ color: "var(--muted)", fontFamily: "var(--font-serif)" }}
            >
              {project.subtitle}
            </p>
          )}
        </header>

        {/* Demo video, hero image, or styled typographic fallback */}
        {project.demoVideo ? (
          <div
            className="w-full aspect-video mb-16 rounded-sm overflow-hidden"
            style={{
              background: "#eef3ef",
              border: "1px solid var(--border)",
            }}
          >
            <ProjectVideo
              src={project.demoVideo}
              poster={project.heroImage || undefined}
              title={project.title}
              controls
              className="w-full h-full object-contain"
            />
          </div>
        ) : project.heroImage ? (
          <div
            className="w-full aspect-video mb-16 rounded-sm overflow-hidden"
            style={{
              background:
                project.imageFit === "contain" ? "#ffffff" : "var(--surface)",
              border: "1px solid var(--border)",
              backgroundImage: `url(${project.heroImage})`,
              backgroundSize:
                project.imageFit === "contain" ? "contain" : "cover",
              backgroundRepeat: "no-repeat",
              backgroundPosition:
                project.imageFit === "contain" ? "center" : "top center",
            }}
          />
        ) : (
          <div className="work-media work-wip w-full aspect-video mb-16">
            <div className="work-wip-inner">
              <span className="work-wip-name">{project.title}</span>
              <span className="work-wip-tag">
                {project.subtitle || project.category}
              </span>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-[1fr_250px] gap-16">
          <div
            className="text-lg leading-relaxed"
            style={{ color: "var(--muted)", fontFamily: "var(--font-sans)" }}
          >
            <p className="mb-6" style={{ color: "var(--fg)" }}>
              {project.description}
            </p>
            {/* Add more detailed case study content here if provided */}
          </div>

          <aside className="flex flex-col gap-8">
            <div>
              <p
                className="text-xs tracking-[0.2em] uppercase mb-3"
                style={{
                  color: "var(--accent)",
                  fontFamily: "var(--font-sans)",
                }}
              >
                Role
              </p>
              <p
                className="text-sm"
                style={{
                  color: "var(--muted)",
                  fontFamily: "var(--font-sans)",
                }}
              >
                {project.role}
              </p>
            </div>
            <div>
              <p
                className="text-xs tracking-[0.2em] uppercase mb-3"
                style={{
                  color: "var(--accent)",
                  fontFamily: "var(--font-sans)",
                }}
              >
                Tech Stack
              </p>
              <ul
                className="flex flex-col gap-2 text-sm"
                style={{
                  color: "var(--muted)",
                  fontFamily: "var(--font-sans)",
                }}
              >
                {project.tech.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
            {project.url && (
              <div>
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs tracking-[0.2em] uppercase transition-opacity hover:opacity-60"
                  style={{
                    color: "var(--fg)",
                    fontFamily: "var(--font-sans)",
                    borderBottom: "1px solid var(--border)",
                    paddingBottom: "4px",
                  }}
                >
                  Live Site ↗
                </a>
              </div>
            )}
            {project.github && (
              <div>
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs tracking-[0.2em] uppercase transition-opacity hover:opacity-60"
                  style={{
                    color: "var(--fg)",
                    fontFamily: "var(--font-sans)",
                    borderBottom: "1px solid var(--border)",
                    paddingBottom: "4px",
                  }}
                >
                  GitHub ↗
                </a>
              </div>
            )}
          </aside>
        </div>
      </div>
    </main>
  );

  if (project.password) {
    return (
      <PasswordGate slug={project.slug} password={project.password}>
        {content}
      </PasswordGate>
    );
  }

  return content;
}
