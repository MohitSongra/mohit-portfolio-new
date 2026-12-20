"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { experience, achievements, skillGroups } from "@/lib/projects";

export default function AboutSection() {
  const marqueeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    
    // Marquee continuous scrolling
    if (marqueeRef.current) {
      const q = gsap.utils.selector(marqueeRef);
      gsap.to(q(".track"), {
        xPercent: -50,
        ease: "none",
        duration: 20,
        repeat: -1,
      });
    }
  }, []);

  return (
    <section id="about" className="py-24 overflow-hidden relative">
      {/* Marquee Background */}
      <div 
        ref={marqueeRef}
        className="marquee-clip absolute top-1/2 left-0 w-[200vw] -translate-y-1/2 opacity-5 pointer-events-none"
      >
        <div className="track flex gap-8 whitespace-nowrap">
          <h2 className="text-[12vw] font-display font-bold italic">
            Full-Stack • Applied AI • Flutter • RAG •
          </h2>
          <h2 className="text-[12vw] font-display font-bold italic">
            Full-Stack • Applied AI • Flutter • RAG •
          </h2>
        </div>
      </div>

      <div className="relative z-10 max-w-[1000px] mx-auto px-6 md:px-12 space-y-8">
        {/* About Me */}
        <div className="liquid-glass-strong p-8 md:p-12 rounded-3xl">
          <h2 className="text-3xl md:text-5xl font-display font-medium text-text mb-8">
            About Me
          </h2>
          <div className="space-y-6 text-muted leading-relaxed text-sm md:text-base max-w-2xl">
            <p>
              I&apos;m Mohit Songra, a final-year B.Tech Information Technology student at Vidyalankar Institute of Technology (VIT), Mumbai (2022–2027). Formerly an AI &amp; Cloud Research Intern at Intelligent Systems Private Limited (EnterpriseSI), I build across applied AI, RAG pipelines, on-device ML, full-stack web, and Flutter mobile apps.
            </p>
            <p>
              I&apos;m currently co-authoring an IEEE conference paper on offline mobile semantic photo retrieval (targeting NCVPRIPG/ICVGIP 2026) and shipping intelligent, production-ready systems with explainable models and robust APIs.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6 border-t border-stroke/50 pt-8">
            <div>
              <span className="block text-xs text-muted uppercase tracking-wider mb-2">Location</span>
              <span className="text-text font-medium">Mumbai, India</span>
            </div>
            <div>
              <span className="block text-xs text-muted uppercase tracking-wider mb-2">Education</span>
              <span className="text-text font-medium">VIT Mumbai</span>
            </div>
            <div>
              <span className="block text-xs text-muted uppercase tracking-wider mb-2">CGPA</span>
              <span className="text-text font-medium">8.5 / 10</span>
            </div>
            <div>
              <span className="block text-xs text-muted uppercase tracking-wider mb-2">Timeline</span>
              <span className="text-text font-medium">2022 – 2027</span>
            </div>
          </div>
        </div>

        {/* Experience */}
        <div className="liquid-glass-strong p-8 md:p-12 rounded-3xl">
          <h3 className="text-2xl md:text-4xl font-display font-medium text-text mb-8">
            Experience
          </h3>
          <div className="space-y-8">
            {experience.map((item) => (
              <div key={`${item.company}-${item.period}`}>
                <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-1 mb-4">
                  <div>
                    <h4 className="text-lg md:text-xl font-medium text-text">
                      {item.role}
                    </h4>
                    <p className="text-sm text-muted">{item.company}</p>
                  </div>
                  <span className="text-xs uppercase tracking-widest text-muted">
                    {item.location} · {item.period}
                  </span>
                </div>
                <ul className="space-y-3 text-sm md:text-base text-muted leading-relaxed list-disc pl-5">
                  {item.highlights.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Research, Achievements & Certifications */}
        <div className="liquid-glass-strong p-8 md:p-12 rounded-3xl">
          <h3 className="text-2xl md:text-4xl font-display font-medium text-text mb-8">
            Research, Achievements &amp; Certifications
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {achievements.map((item) => (
              <div
                key={item.title}
                className="p-5 rounded-2xl border border-stroke/60 bg-surface/30"
              >
                <span className="block text-[10px] uppercase tracking-[0.22em] text-muted mb-2">
                  {item.label}
                </span>
                <h4 className="text-base font-medium text-text mb-1">
                  {item.title}
                </h4>
                {item.meta && (
                  <p className="text-xs italic text-muted mb-3">{item.meta}</p>
                )}
                <p className="text-sm text-muted leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Skills */}
        <div className="liquid-glass-strong p-8 md:p-12 rounded-3xl">
          <h3 className="text-2xl md:text-4xl font-display font-medium text-text mb-8">
            Skills &amp; Stack
          </h3>
          <div className="space-y-6">
            {skillGroups.map((group) => (
              <div
                key={group.category}
                className="grid grid-cols-1 md:grid-cols-[200px_1fr] gap-3 md:gap-6 items-start border-t border-stroke/40 pt-5 first:border-t-0 first:pt-0"
              >
                <span className="text-xs uppercase tracking-[0.18em] text-muted pt-1.5">
                  {group.category}
                </span>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1.5 rounded-full text-xs font-medium text-text bg-surface/50 border border-stroke/70"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
