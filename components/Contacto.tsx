"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { contacto, brand } from "@/lib/copy";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

export default function Contacto() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".contact-fade", {
        y: 40,
        opacity: 0,
        duration: 1.2,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: { trigger: root.current, start: "top 75%" },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={root}
      id="contacto"
      className="relative py-32 md:py-56 px-6 md:px-10 border-t border-gold/10"
    >
      <div className="mx-auto max-w-[1100px] text-center">
        <span className="contact-fade eyebrow inline-flex items-center gap-4 justify-center mb-8">
          <span className="w-8 h-px bg-gold" />
          {contacto.eyebrow}
          <span className="w-8 h-px bg-gold" />
        </span>
        <h2 className="contact-fade font-serif text-5xl md:text-7xl lg:text-[92px] leading-[0.95] tracking-tightest text-bone mb-8 text-balance">
          {contacto.headline}
        </h2>
        <p className="contact-fade max-w-xl mx-auto text-bone/70 text-lg leading-relaxed mb-14">
          {contacto.body}
        </p>
        <div className="contact-fade flex flex-col md:flex-row items-center justify-center gap-6">
          <a
            href={`https://wa.me/${brand.whatsapp}?text=${encodeURIComponent(
              "Quiero iniciar la práctica LUCIFER — Eterna Juventud."
            )}`}
            target="_blank"
            rel="noopener"
            className="group inline-flex items-center gap-4 bg-gold text-obsidian-deep px-10 py-5 text-sm tracking-[0.24em] uppercase hover:bg-gold-soft transition-all drop-shadow-gold"
          >
            <span className="ornament !w-2 !h-2 !shadow-none" />
            {contacto.ctaWhatsApp}
          </a>
          <a
            href={`mailto:${brand.email}`}
            className="inline-flex items-center gap-3 text-bone/70 text-sm tracking-[0.24em] uppercase hover:text-gold transition-colors border-b border-gold/30 pb-1"
          >
            {contacto.ctaEmail}
          </a>
        </div>
        <div className="contact-fade mt-16 flex flex-col md:flex-row items-center justify-center gap-6 md:gap-12 text-bone/50 text-xs tracking-[0.28em] uppercase">
          <span>{brand.phone}</span>
          <span className="hidden md:inline w-px h-4 bg-gold/30" />
          <span>{brand.email}</span>
          <span className="hidden md:inline w-px h-4 bg-gold/30" />
          <span>{brand.city}</span>
        </div>
      </div>
    </section>
  );
}
