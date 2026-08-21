"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { pilares } from "@/lib/copy";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

export default function Pilares() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".pilar-card").forEach((card, i) => {
        const img = card.querySelector<HTMLElement>(".pilar-img");
        const inner = card.querySelector<HTMLElement>(".pilar-inner");
        gsap.from(inner, {
          y: 80,
          opacity: 0,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: { trigger: card, start: "top 78%" },
        });
        if (img) {
          gsap.to(img, {
            yPercent: -8,
            ease: "none",
            scrollTrigger: {
              trigger: card,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.8,
            },
          });
        }
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} id="practica" className="relative py-32 md:py-48 px-6 md:px-10 border-t border-gold/10">
      <div className="mx-auto max-w-[1400px]">
        <div className="text-center mb-20 md:mb-28">
          <span className="eyebrow inline-flex items-center gap-4 justify-center mb-6">
            <span className="w-8 h-px bg-gold" />
            Tres pilares · Una práctica adictiva
            <span className="w-8 h-px bg-gold" />
          </span>
          <h2 className="font-serif text-5xl md:text-7xl lg:text-[92px] leading-[0.95] tracking-tightest text-bone text-balance max-w-4xl mx-auto">
            La construcción del <em className="text-gold not-italic">cuerpo divino</em> ocurre en tres estratos.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {pilares.map((p, i) => (
            <article
              key={p.n}
              className="pilar-card group relative overflow-hidden bg-obsidian border border-gold/10 hover:border-gold/40 transition-colors duration-700"
            >
              <div className="relative aspect-[3/4] overflow-hidden">
                <div className="pilar-img absolute inset-0 scale-110">
                  <Image
                    src={p.asset}
                    alt={p.title}
                    fill
                    priority={i === 0}
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian-deep via-obsidian-deep/50 to-obsidian-deep/10" />
                <div className="absolute top-6 left-6 flex items-center gap-3">
                  <span className="font-serif italic text-5xl text-gold leading-none">{p.n}</span>
                  <span className="text-2xl text-gold-soft">{p.ornament}</span>
                </div>
              </div>
              <div className="pilar-inner p-8 md:p-10">
                <p className="eyebrow mb-3">{p.subtitle}</p>
                <h3 className="font-serif text-3xl md:text-4xl text-bone leading-tight mb-5 tracking-tightest">
                  {p.title}
                </h3>
                <p className="text-bone/70 text-[15px] leading-relaxed mb-6">{p.body}</p>
                <p className="text-[10px] tracking-[0.28em] uppercase text-gold/70 border-t border-gold/15 pt-4">
                  {p.tag}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
