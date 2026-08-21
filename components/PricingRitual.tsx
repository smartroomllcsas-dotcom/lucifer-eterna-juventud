"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { inversion, brand } from "@/lib/copy";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

export default function PricingRitual() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".month-card").forEach((c, i) => {
        gsap.from(c, {
          y: 80,
          opacity: 0,
          duration: 1.1,
          delay: i * 0.15,
          ease: "power3.out",
          scrollTrigger: { trigger: c, start: "top 82%" },
        });
      });
      gsap.from(".ritual-price", {
        scale: 0.94,
        opacity: 0,
        duration: 1.4,
        ease: "expo.out",
        scrollTrigger: { trigger: ".ritual-price", start: "top 80%" },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={root}
      id="inversion"
      className="relative py-32 md:py-48 px-6 md:px-10 border-t border-gold/10 overflow-hidden"
    >
      {/* Ambient bg */}
      <div className="absolute inset-0 opacity-30 pointer-events-none">
        <Image
          src="/assets/ritual-atmosphere.webp"
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-obsidian-deep via-obsidian-deep/70 to-obsidian-deep" />
      </div>

      <div className="relative mx-auto max-w-[1300px]">
        <div className="text-center mb-20 md:mb-28">
          <span className="eyebrow inline-flex items-center gap-4 justify-center mb-6">
            <span className="w-8 h-px bg-gold" />
            {inversion.eyebrow}
            <span className="w-8 h-px bg-gold" />
          </span>
          <h2 className="font-serif text-4xl md:text-6xl lg:text-7xl leading-[1.02] tracking-tightest text-bone max-w-4xl mx-auto text-balance">
            {inversion.headline}
          </h2>
        </div>

        <div className="ritual-price mx-auto max-w-3xl mb-24 text-center border border-gold/25 bg-obsidian-deep/60 backdrop-blur-md p-10 md:p-16 relative">
          <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-obsidian-deep px-4 text-[10px] tracking-[0.4em] uppercase text-gold">
            Compromiso mínimo
          </span>
          <p className="font-serif italic text-2xl md:text-3xl text-bone/80 mb-4">
            {inversion.packageDuration} de práctica
          </p>
          <p className="font-serif text-6xl md:text-8xl text-gold tracking-tightest leading-none mb-2">
            COP ${inversion.packagePrice}
          </p>
          <p className="text-bone/50 text-sm tracking-[0.24em] uppercase">
            USD ${inversion.packagePriceUSD}
          </p>
          <div className="my-8 rule w-32 mx-auto" />
          <p className="text-bone/60 max-w-md mx-auto text-[15px] leading-relaxed">
            {inversion.continuidad}
          </p>
          <a
            href={`https://wa.me/${brand.whatsapp}?text=${encodeURIComponent(
              "Quiero iniciar el ritual completo de 3 meses."
            )}`}
            target="_blank"
            rel="noopener"
            className="inline-flex items-center gap-4 mt-10 bg-gold text-obsidian-deep px-10 py-5 text-sm tracking-[0.24em] uppercase hover:bg-gold-soft transition-all drop-shadow-gold"
          >
            <span className="ornament !w-2 !h-2 !shadow-none" />
            Reservar mi cupo
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          {inversion.months.map((m) => (
            <div
              key={m.n}
              className="month-card relative border border-gold/15 bg-obsidian-deep/60 backdrop-blur p-8 md:p-10 hover:border-gold/40 transition-colors duration-700"
            >
              <p className="text-[10px] tracking-[0.4em] uppercase text-gold mb-6">{m.n}</p>
              <h3 className="font-serif text-3xl text-bone tracking-tightest leading-tight mb-2">
                {m.title}
              </h3>
              <p className="text-bone/50 italic font-serif mb-6">{m.subtitle}</p>
              <p className="text-gold-soft text-lg font-serif tracking-tight border-t border-gold/15 pt-5">
                {m.priceCOP}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
