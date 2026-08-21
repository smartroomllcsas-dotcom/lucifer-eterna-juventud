"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { autor, brand } from "@/lib/copy";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

export default function Autor() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".autor-fade", {
        y: 60,
        opacity: 0,
        duration: 1.1,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: { trigger: root.current, start: "top 78%" },
      });
      gsap.to(".autor-img", {
        yPercent: -12,
        ease: "none",
        scrollTrigger: {
          trigger: root.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.8,
        },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="relative py-32 md:py-48 px-6 md:px-10 border-t border-gold/10 overflow-hidden">
      <div className="mx-auto max-w-[1300px]">
        <div className="grid grid-cols-12 gap-6 md:gap-12 items-center">
          <div className="col-span-12 md:col-span-5 relative aspect-[3/4] overflow-hidden">
            <div className="autor-img absolute inset-0 scale-110">
              <Image
                src="/assets/body-sculpture.webp"
                alt={autor.headline}
                fill
                sizes="(min-width: 768px) 40vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-obsidian-deep via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between">
              <span className="font-serif italic text-gold text-lg">est. Medellín</span>
              <span className="text-[10px] tracking-[0.32em] uppercase text-gold/70">Ritual privado</span>
            </div>
          </div>
          <div className="col-span-12 md:col-span-7">
            <p className="autor-fade eyebrow inline-flex items-center gap-3 mb-6">
              <span className="w-8 h-px bg-gold" />
              {autor.eyebrow}
            </p>
            <h2 className="autor-fade font-serif text-5xl md:text-7xl leading-[0.98] tracking-tightest text-bone mb-4">
              {autor.headline}
            </h2>
            <p className="autor-fade font-serif italic text-gold/90 text-lg md:text-xl mb-10 text-balance">
              {autor.role}
            </p>
            <div className="autor-fade max-w-xl space-y-6 text-bone/75 text-[17px] leading-relaxed">
              {autor.body.map((p, i) => (
                <p key={i} className="text-pretty">
                  {p}
                </p>
              ))}
            </div>
            <a
              href={brand.instagramUrl}
              target="_blank"
              rel="noopener"
              className="autor-fade inline-flex items-center gap-4 mt-10 pt-6 border-t border-gold/20 group"
            >
              <span className="w-10 h-10 border border-gold/40 flex items-center justify-center group-hover:bg-gold group-hover:text-obsidian-deep transition-colors text-gold">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <rect x="3" y="3" width="18" height="18" rx="4" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
                </svg>
              </span>
              <span className="flex flex-col">
                <span className="text-[10px] tracking-[0.32em] uppercase text-gold">{autor.instagramCta}</span>
                <span className="font-serif italic text-xl text-bone group-hover:text-gold transition-colors">
                  {autor.instagramHandle}
                </span>
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
