"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { beneficios } from "@/lib/copy";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

export default function Beneficios() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".benefit-row").forEach((r, i) => {
        gsap.from(r, {
          x: -60,
          opacity: 0,
          duration: 1,
          delay: i * 0.08,
          ease: "power3.out",
          scrollTrigger: { trigger: r, start: "top 88%" },
        });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={root}
      id="beneficios"
      className="relative py-32 md:py-48 px-6 md:px-10 border-t border-gold/10"
      style={{
        backgroundImage:
          "radial-gradient(1000px 700px at 80% 20%, oklch(0.16 0.03 60 / 0.35), transparent 60%)",
      }}
    >
      <div className="mx-auto max-w-[1300px]">
        <div className="mb-16 md:mb-24">
          <span className="eyebrow inline-flex items-center gap-3 mb-6">
            <span className="w-8 h-px bg-gold" />
            Beneficios · Signos de la práctica
          </span>
          <h2 className="font-serif text-5xl md:text-7xl lg:text-[92px] leading-[0.95] tracking-tightest text-bone text-balance max-w-4xl">
            La evidencia se manifiesta en <em className="text-gold not-italic">cinco frentes</em>.
          </h2>
        </div>

        <ul>
          {beneficios.map((b, i) => (
            <li
              key={b.title}
              className="benefit-row group grid grid-cols-12 items-center gap-6 md:gap-10 py-8 md:py-12 border-t border-gold/12 last:border-b hover:pl-4 transition-all duration-700"
            >
              <span className="col-span-2 md:col-span-1 font-mono text-gold/60 text-xs tracking-[0.2em]">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="col-span-10 md:col-span-5 font-serif text-3xl md:text-5xl text-bone tracking-tightest group-hover:text-gold transition-colors duration-700">
                {b.title}
              </h3>
              <p className="col-span-12 md:col-span-5 md:col-start-8 text-bone/60 text-base md:text-lg leading-relaxed">
                {b.desc}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
