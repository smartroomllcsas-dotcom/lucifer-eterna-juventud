"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { manifiesto } from "@/lib/copy";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

export default function Manifiesto() {
  const root = useRef<HTMLElement>(null);
  const headline = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Word-by-word reveal
      if (headline.current) {
        const words = headline.current.querySelectorAll(".word");
        gsap.set(words, { opacity: 0.12 });
        gsap.to(words, {
          opacity: 1,
          duration: 0.4,
          stagger: 0.05,
          ease: "power1.out",
          scrollTrigger: {
            trigger: headline.current,
            start: "top 78%",
            end: "top 30%",
            scrub: 0.6,
          },
        });
      }
      gsap.utils.toArray<HTMLElement>(".manifiesto-para").forEach((p, i) => {
        gsap.from(p, {
          y: 40,
          opacity: 0,
          duration: 1,
          delay: i * 0.08,
          ease: "power3.out",
          scrollTrigger: { trigger: p, start: "top 85%" },
        });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  const words = manifiesto.headline.split(" ");

  return (
    <section ref={root} id="manifiesto" className="relative py-32 md:py-48 px-6 md:px-10">
      <div className="mx-auto max-w-[1200px]">
        <div className="grid grid-cols-12 gap-6 md:gap-10">
          <div className="col-span-12 md:col-span-3">
            <span className="eyebrow inline-flex items-center gap-3">
              <span className="w-8 h-px bg-gold" />
              {manifiesto.eyebrow}
            </span>
            <p className="mt-6 text-bone/40 text-xs tracking-[0.3em] uppercase">
              I / III
            </p>
          </div>
          <div className="col-span-12 md:col-span-9">
            <h2
              ref={headline}
              className="font-serif text-4xl md:text-6xl lg:text-7xl leading-[1.04] tracking-tightest text-bone mb-14 text-balance"
            >
              {words.map((w, i) => (
                <span key={i} className="word inline-block mr-[0.22em]">
                  {w}
                </span>
              ))}
            </h2>
            <div className="max-w-2xl space-y-8 text-bone/75 text-lg md:text-xl font-light leading-relaxed">
              {manifiesto.body.map((p, i) => (
                <p key={i} className="manifiesto-para text-pretty">
                  {p}
                </p>
              ))}
              <p className="manifiesto-para pt-4 border-t border-gold/15 text-gold italic font-serif text-2xl md:text-3xl">
                {manifiesto.signature}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
