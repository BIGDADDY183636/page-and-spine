"use client";

import { useState, useEffect } from "react";

const links = [
  { label: "sections", href: "#sections" },
  { label: "events", href: "#events" },
  { label: "visit", href: "#visit" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-400 ${
        scrolled
          ? "bg-cream/96 backdrop-blur-md border-b border-ink/[0.08]"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-5xl mx-auto px-8 py-4 flex items-center justify-between">
        {/* Wordmark */}
        <a
          href="#"
          className="font-display font-medium italic text-burgundy leading-none select-none"
          style={{ fontSize: "1.25rem", letterSpacing: "0.01em" }}
        >
          Page &amp; Spine
        </a>

        {/* Italic serif nav links */}
        <div className="hidden md:flex items-center gap-8">
          {links.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              className="font-display italic text-ink/50 text-[0.92rem] hover:text-burgundy transition-colors duration-200"
            >
              {label}
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
}
