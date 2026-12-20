"use client";

import { useEffect, useRef, useState } from "react";

interface ProjectVideoProps {
  src: string;
  poster?: string;
  title: string;
  controls?: boolean;
  className?: string;
}

export default function ProjectVideo({
  src,
  poster,
  title,
  controls = false,
  className = "",
}: ProjectVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            video.play().catch(() => {
              // Ignore autoplay rejection if browser restricts it
            });
          } else {
            video.pause();
          }
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(video);

    return () => {
      observer.disconnect();
      video.pause();
    };
  }, []);

  return (
    <div className="relative w-full h-full">
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        muted
        loop
        playsInline
        preload="metadata"
        controls={controls}
        aria-label={`${title} demo video`}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className={className}
      />
      {!controls && (
        <span className="pointer-events-none absolute top-3 right-3 z-10 inline-flex items-center gap-1.5 rounded-full bg-black/60 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.18em] text-white backdrop-blur-md">
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              playing ? "bg-emerald-400 animate-pulse" : "bg-white/60"
            }`}
          />
          {playing ? "Demo playing" : "Demo video"}
        </span>
      )}
    </div>
  );
}
