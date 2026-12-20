"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import VideoBackground from "./VideoBackground";

export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const signatureRef = useRef<HTMLDivElement>(null);
  const roleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Reveal animations
      gsap.to(signatureRef.current, {
        opacity: 1,
        y: 0,
        duration: 1.2,
        ease: "power3.out",
        delay: 0.2,
      });

      gsap.to(roleRef.current, {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "power3.out",
        delay: 0.6,
      });

      // Floating animation for the hero content
      gsap.to(containerRef.current, {
        y: -10,
        rotation: -0.4,
        duration: 3.5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="relative w-full h-screen overflow-hidden flex items-center justify-center">
      {/* Absolute background element */}
      <VideoBackground />

      {/* Glow pulse behind the text for cinematic feel */}
      <div className="loader-glow z-10" />

      {/* Main hero content container */}
      <div
        ref={containerRef}
        className="relative z-20 flex flex-col items-center justify-center text-center mt-12 px-6"
      >
        <div className="relative inline-block mb-6">
          <div className="absolute -inset-1 rounded-full ring-btn opacity-0 transition-opacity duration-700 blur-sm" />
          <div
            className="joey-pill"
            style={{ padding: "8px 16px" }}
          >
            <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_#10b981] animate-pulse" />
            <span className="text-xs font-medium tracking-wide uppercase">
              Available for new projects
            </span>
          </div>
        </div>

        <div
          ref={signatureRef}
          className="opacity-0 translate-y-8"
        >
          <h1 className="signature-name text-7xl md:text-9xl text-text">
            Mohit <span className="last">Songra</span>
          </h1>
          <svg className="signature-underline" viewBox="0 0 320 18" preserveAspectRatio="none">
            <path d="M5,12 Q160,2 315,12" />
          </svg>
        </div>

        <div
          ref={roleRef}
          className="opacity-0 translate-y-4 mt-8 flex flex-col items-center gap-3"
        >
          <p className="text-muted tracking-[0.22em] uppercase text-xs md:text-sm font-medium">
            Full-Stack, Mobile &amp; Applied AI Developer
          </p>
          <p className="text-muted/60 tracking-widest text-[10px] md:text-xs uppercase">
            RAG · On-Device AI · Flutter · Mumbai, India
          </p>
        </div>
      </div>

      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 text-muted">
        <span className="text-[10px] uppercase tracking-[0.2em]">Scroll</span>
        <div className="w-[1px] h-12 bg-stroke overflow-hidden relative">
          <div className="absolute top-0 left-0 w-full h-1/2 bg-accent animate-scroll-down" />
        </div>
      </div>
    </section>
  );
}
