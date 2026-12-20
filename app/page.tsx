"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import Loader from "@/components/Loader";
import HeroSection from "@/components/HeroSection";
import WorkSection from "@/components/WorkSection";
import AboutSection from "@/components/AboutSection";
import AgentWidget from "@/components/AgentWidget";
import { contact } from "@/lib/projects";

export default function Home() {
  const [loaded, setLoaded] = useState(false);

  return (
    <>
      <Loader onComplete={() => setLoaded(true)} />

      <main className={`transition-opacity duration-700 ${loaded ? "opacity-100" : "opacity-0"}`} id="main">
        
        {/* Top Hero Section */}
        <div id="top">
          <HeroSection />
        </div>

        {/* Work Grid */}
        <WorkSection />

        {/* About Section */}
        <AboutSection />

        <AgentWidget />

        {/* Footer */}
        <footer className="px-6 py-12 md:px-12 border-t border-stroke bg-bg mt-24">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex flex-col items-center md:items-start gap-2">
              <span className="text-sm text-muted font-medium">
                © {new Date().getFullYear()} Mohit Songra.
              </span>
              <span className="text-xs italic text-muted/70">
                &ldquo;Intelligent interfaces. Production-ready APIs. Explainable models. Compounding daily code.&rdquo;
              </span>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-6">
              {[
                { href: contact.github, label: "GitHub" },
                { href: contact.linkedin, label: "LinkedIn" },
                { href: contact.leetcode, label: "LeetCode" },
                { href: contact.kaggle, label: "Kaggle" },
                { href: `mailto:${contact.email}`, label: "Email" },
              ].map(({ href, label }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("mailto") ? undefined : "_blank"}
                  rel={href.startsWith("mailto") ? undefined : "noopener noreferrer"}
                  className="text-sm font-medium transition-opacity hover:opacity-60 text-text underline decoration-stroke underline-offset-4"
                >
                  {label}
                </a>
              ))}
            </div>
          </div>
        </footer>
      </main>
    </>
  );
}
