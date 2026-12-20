"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import ThemeToggle from "./ThemeToggle";

export default function Nav() {
  const [hidden, setHidden] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    let last = window.scrollY;

    const onScroll = () => {
      const y = window.scrollY;
      setHidden(y > last && y > 80);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>

      <div
        id="navPill"
        className="fixed top-6 left-1/2 -translate-x-1/2 z-50 transition-transform duration-300"
        style={{
          transform: hidden ? "translate(-50%, -150%)" : "translate(-50%, 0)",
        }}
      >
        <div className="liquid-glass flex items-center justify-between px-5 py-3 rounded-full shadow-2xl min-w-[320px] md:min-w-[400px]">
          <Link
            href="/"
            className="flex items-center gap-2 group outline-none"
            aria-label="Home"
          >
            <div className="w-7 h-7 rounded-full bg-surface border border-stroke flex items-center justify-center font-display text-sm font-bold logo-wrap relative">
              MS
              <div className="absolute inset-[-2px] rounded-full logo-ring -z-10"></div>
            </div>
          </Link>

          <nav className="flex items-center gap-5">
            {[
              { href: "/#work", label: "Work" },
              { href: "/#about", label: "About" },
            ].map(({ href, label }) => (
              <Link
                key={label}
                href={href}
                className="text-[13px] tracking-wide font-medium transition-opacity hover:opacity-60 text-text"
              >
                {label}
              </Link>
            ))}
            <ThemeToggle />
          </nav>
        </div>
      </div>
    </>
  );
}
