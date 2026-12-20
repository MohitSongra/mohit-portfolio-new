import { projects } from "@/lib/projects";
import ProjectCard from "@/components/ProjectCard";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Work",
  description: "Selected projects, research, and technical implementations.",
};

export default function WorkPage() {
  return (
    <main
      className="min-h-screen px-6 py-32 md:px-16"
      style={{ background: "var(--bg)" }}
    >
      <div className="max-w-7xl mx-auto">
        <header className="mb-20">
          <h1
            className="mb-6"
            style={{
              fontFamily: "var(--font-serif)",
              fontSize: "clamp(3rem, 6vw, 6rem)",
              lineHeight: 1,
              color: "var(--fg)",
            }}
          >
            Selected <span style={{ color: "var(--muted)" }}>Work</span>
          </h1>
          <p
            className="max-w-2xl text-lg leading-relaxed"
            style={{ color: "var(--muted)", fontFamily: "var(--font-sans)" }}
          >
            A collection of projects spanning full-stack development, applied
            machine learning, and system architecture.
          </p>
        </header>

        <div className="grid grid-cols-1 gap-12">
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </div>
    </main>
  );
}
