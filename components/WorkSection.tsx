"use client";

import { useState } from "react";
import Link from "next/link";
import { projects } from "@/lib/projects";
import ProjectCard from "./ProjectCard";

export default function WorkSection() {
  const [expanded, setExpanded] = useState(false);
  
  // Featured works vs extra works
  const featured = projects.slice(0, 3);
  const extra = projects.slice(3);

  return (
    <section id="work" className="pt-24 pb-12 px-6 md:px-12 max-w-[1400px] mx-auto">
      <div className="mb-12">
        <h2 className="text-3xl md:text-5xl font-display font-medium text-text mb-4">
          Selected Work
        </h2>
        <p className="text-muted text-sm max-w-md">
          A showcase of recent projects spanning applied AI, RAG pipelines, on-device ML, Flutter mobile, and full-stack engineering.
        </p>
      </div>

      <div 
        id="bento" 
        className={`grid grid-cols-1 md:grid-cols-2 gap-6 ${expanded ? "expanded" : ""}`}
      >
        {/* Featured Projects mapped to Bento grid */}
        {featured.map((project, index) => {
          // Add custom bento grid spans depending on index for masonry effect
          const isLarge = index === 0;
          return (
            <div key={project.slug} className={isLarge ? "md:col-span-2" : ""}>
              <ProjectCard project={project} priority={isLarge} />
            </div>
          );
        })}

        {/* Extra Projects */}
        <div className="work-extra md:col-span-2 mt-4 grid grid-cols-1 md:grid-cols-2 gap-6">
          {extra.map((project) => (
            <div key={project.slug}>
              <ProjectCard project={project} />
            </div>
          ))}
        </div>
      </div>

      {extra.length > 0 && (
        <div className="mt-16 flex justify-center">
          <button 
            className="see-more-btn"
            aria-expanded={expanded}
            onClick={() => setExpanded(!expanded)}
          >
            <span>{expanded ? "See less" : "See more work"}</span>
            <svg className="sm-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </button>
        </div>
      )}
    </section>
  );
}
