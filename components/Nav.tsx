"use client";

import { useEffect, useState } from "react";
import { brand, nav } from "@/lib/copy";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-500 ${
        scrolled ? "backdrop-blur-lg bg-obsidian-deep/70 border-b border-gold/10 py-3" : "py-6"
      }`}
    >
      <div className="mx-auto max-w-[1400px] px-6 md:px-10 flex items-center justify-between">
        <a href="#top" className="flex items-baseline gap-3 group">
          <span
            className="font-serif italic text-2xl md:text-[26px] tracking-tightest text-bone group-hover:text-gold transition-colors"
            style={{ letterSpacing: "0.28em" }}
          >
            {brand.name}
          </span>
          <span className="hidden md:inline text-[9px] tracking-[0.4em] uppercase text-gold/70">
            {brand.tagline}
          </span>
        </a>
        <nav className="hidden md:flex items-center gap-8">
          {nav.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="text-[11px] tracking-[0.32em] uppercase text-bone/60 hover:text-gold transition-colors"
            >
              {n.label}
            </a>
          ))}
        </nav>
        <a
          href={`https://wa.me/${brand.whatsapp}`}
          target="_blank"
          rel="noopener"
          className="hidden md:inline-flex items-center gap-2 text-[11px] tracking-[0.32em] uppercase text-obsidian-deep bg-gold px-4 py-2 hover:bg-gold-soft transition-colors"
        >
          Iniciar
        </a>
      </div>
    </header>
  );
}
