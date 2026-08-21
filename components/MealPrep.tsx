"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { mealTiers, menuHighlights, brand } from "@/lib/copy";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

const tierAssets = ["/assets/food-smoothie.webp", "/assets/food-seafood.webp", "/assets/food-wrap.webp"];

export default function MealPrep() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".tier-card").forEach((c, i) => {
        gsap.from(c, {
          y: 60,
          opacity: 0,
          duration: 1,
          delay: i * 0.12,
          ease: "power3.out",
          scrollTrigger: { trigger: c, start: "top 85%" },
        });
      });
      gsap.utils.toArray<HTMLElement>(".menu-item").forEach((m, i) => {
        gsap.from(m, {
          opacity: 0,
          y: 20,
          duration: 0.6,
          delay: (i % 3) * 0.08,
          ease: "power2.out",
          scrollTrigger: { trigger: m, start: "top 90%" },
        });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} id="alimentacion" className="relative py-32 md:py-48 px-6 md:px-10 border-t border-gold/10">
      <div className="mx-auto max-w-[1400px]">
        <div className="grid grid-cols-12 gap-6 md:gap-10 mb-20">
          <div className="col-span-12 md:col-span-5">
            <span className="eyebrow inline-flex items-center gap-3 mb-6">
              <span className="w-8 h-px bg-gold" />
              Alimentación para dioses
            </span>
            <h2 className="font-serif text-5xl md:text-6xl lg:text-7xl leading-[0.98] tracking-tightest text-bone text-balance">
              El menú de una <em className="text-gold not-italic">dieta sagrada</em>.
            </h2>
            <p className="mt-8 text-bone/70 text-lg leading-relaxed max-w-md">
              Cinco preparaciones al día, cinco días a la semana. Cocinadas con
              ingredientes locales y orgánicos, entregadas en Medellín.
              Elige entre vegano, pescados y mariscos, o mixto.
            </p>
          </div>
          <div className="col-span-12 md:col-span-6 md:col-start-7 relative aspect-[16/9] overflow-hidden border border-gold/15">
            <video
              className="absolute inset-0 w-full h-full object-cover"
              poster="/assets/food-seafood.webp"
              autoPlay muted loop playsInline preload="metadata"
            >
              <source src="/videos/food.mp4" type="video/mp4" />
            </video>
            <div className="absolute inset-0 bg-gradient-to-t from-obsidian-deep/50 to-transparent" />
            <span className="absolute bottom-4 right-4 text-[10px] tracking-[0.32em] uppercase text-gold/80">
              Cocina · en vivo
            </span>
          </div>
        </div>

        {/* Pricing tiers */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 mb-24">
          {mealTiers.map((t, i) => (
            <div
              key={t.label}
              className={`tier-card group relative overflow-hidden border transition-all duration-700 ${
                t.highlight
                  ? "border-gold bg-gradient-to-b from-obsidian-lift to-obsidian"
                  : "border-gold/15 bg-obsidian/60 hover:border-gold/40"
              }`}
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={tierAssets[i]}
                  alt={t.label}
                  fill
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="object-cover opacity-70 group-hover:opacity-90 group-hover:scale-105 transition-all duration-1000"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-obsidian-deep" />
                {t.highlight && (
                  <span className="absolute top-4 right-4 text-[10px] tracking-[0.32em] uppercase text-obsidian-deep bg-gold px-3 py-1">
                    Recomendado
                  </span>
                )}
              </div>
              <div className="p-8 md:p-10">
                <p className="font-serif text-4xl md:text-5xl text-bone tracking-tightest mb-1">{t.label}</p>
                <p className="text-bone/50 text-sm mb-8">{t.days}</p>
                <div className="border-t border-gold/15 pt-6 mb-6">
                  <p className="font-serif text-3xl md:text-4xl text-gold tracking-tight">
                    COP <span className="text-bone">${t.priceCOP}</span>
                  </p>
                  <p className="text-bone/40 text-sm mt-1">USD ${t.priceUSD}</p>
                </div>
                <ul className="space-y-3 mb-8">
                  {t.perks.map((p) => (
                    <li key={p} className="text-bone/70 text-[13px] flex items-start gap-3">
                      <span className="text-gold text-xs pt-1">◆</span>
                      {p}
                    </li>
                  ))}
                </ul>
                <a
                  href={`https://wa.me/${brand.whatsapp}?text=${encodeURIComponent(
                    `Quiero el plan de ${t.label} — Alimentación para Dioses.`
                  )}`}
                  target="_blank"
                  rel="noopener"
                  className={`inline-flex items-center justify-center w-full py-4 text-xs tracking-[0.28em] uppercase transition-colors ${
                    t.highlight
                      ? "bg-gold text-obsidian-deep hover:bg-gold-soft"
                      : "border border-gold/40 text-gold hover:bg-gold hover:text-obsidian-deep"
                  }`}
                >
                  Reservar
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Menu highlights */}
        <div>
          <div className="flex items-baseline justify-between mb-10">
            <h3 className="font-serif text-3xl md:text-4xl text-bone tracking-tightest">
              Selección del menú
            </h3>
            <p className="text-[10px] tracking-[0.32em] uppercase text-gold/70">
              5 comidas · día · rotación semanal
            </p>
          </div>
          <ul className="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-6 border-t border-gold/15 pt-8">
            {menuHighlights.map((m) => (
              <li key={m.name} className="menu-item flex items-baseline justify-between gap-4 pb-4 border-b border-gold/8">
                <div>
                  <p className="font-serif text-[17px] text-bone leading-tight">{m.name}</p>
                  <p className="text-[11px] tracking-[0.24em] uppercase text-bone/40 mt-1">{m.type}</p>
                </div>
                <p className="text-[10px] tracking-[0.24em] uppercase text-gold/70 whitespace-nowrap text-right">
                  {m.moment}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
