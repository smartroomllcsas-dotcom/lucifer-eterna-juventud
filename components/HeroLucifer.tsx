"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { hero, brand } from "@/lib/copy";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

export default function HeroLucifer() {
  const root = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const ctx = gsap.context(() => {
      if (headlineRef.current) {
        const lines = headlineRef.current.querySelectorAll(".line");
        gsap.from(lines, {
          yPercent: 110,
          opacity: 0,
          duration: 1.5,
          ease: "expo.out",
          stagger: 0.14,
          delay: 0.4,
        });
      }
      gsap.from(".hero-eyebrow", { y: 20, opacity: 0, duration: 1, ease: "power2.out", delay: 0.2 });
      gsap.from(".hero-sub", { y: 30, opacity: 0, duration: 1, ease: "power3.out", delay: 1.1 });
      gsap.from(".hero-ctas > *", { y: 20, opacity: 0, duration: 0.9, stagger: 0.1, ease: "power3.out", delay: 1.4 });
      gsap.from(".hero-side", { y: 20, opacity: 0, duration: 1, ease: "power2.out", delay: 1.6 });

      // Scroll parallax on the video stage
      gsap.to(stage.current, {
        yPercent: -20,
        scale: 1.06,
        opacity: 0.4,
        ease: "none",
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: "bottom top",
          scrub: 0.5,
        },
      });
      // Push copy up slightly on scroll for depth
      gsap.to(".hero-copy", {
        yPercent: -40,
        opacity: 0,
        ease: "none",
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: "bottom top",
          scrub: 0.8,
        },
      });
    }, root);

    // Ensure autoplay
    const v = videoRef.current;
    if (v) {
      v.play().catch(() => {});
    }
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={root}
      id="top"
      className="relative min-h-[100svh] w-full overflow-hidden flex items-end pb-14 md:pb-20"
    >
      {/* Video hero — cinematic sculpture in the void */}
      <div ref={stage} className="absolute inset-0 z-0 vignette">
        <video
          ref={videoRef}
          className="absolute inset-0 w-full h-full object-cover"
          poster="/assets/hero-obsidian.webp"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
        >
          <source src="/videos/hero.mp4" type="video/mp4" />
        </video>
        {/* Composed obsidian darkening + subtle warm bloom */}
        <div className="absolute inset-0 bg-gradient-to-b from-obsidian-deep/45 via-obsidian-deep/20 to-obsidian-deep" />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(1200px 700px at 25% 40%, oklch(0.75 0.11 85 / 0.10), transparent 60%)",
          }}
        />
      </div>

      <div className="grain" />

      {/* Copy layer */}
      <div className="hero-copy relative z-20 mx-auto w-full max-w-[1400px] px-6 md:px-10 grid grid-cols-12 gap-6 items-end">
        <div className="col-span-12 md:col-span-8">
          <span className="hero-eyebrow eyebrow inline-flex items-center gap-3 mb-6 md:mb-10">
            <span className="inline-block w-8 h-px bg-gold" />
            {hero.eyebrow}
          </span>
          <h1
            ref={headlineRef}
            className="font-serif text-[13vw] md:text-[8.6vw] leading-[0.94] text-bone mb-6 md:mb-10 drop-shadow-[0_2px_40px_rgba(0,0,0,0.55)]"
            style={{ letterSpacing: "-0.055em" }}
          >
            {hero.headline.split("\n").map((l, i) => (
              <span key={i} className="block overflow-hidden">
                <span className="line inline-block">{l}</span>
              </span>
            ))}
          </h1>
          <p className="hero-sub font-serif italic text-2xl md:text-4xl text-gold-soft mb-8 md:mb-12 tracking-tight">
            {hero.sub}
          </p>
          <div className="hero-ctas flex flex-wrap items-center gap-4 md:gap-6">
            <a
              href={`https://wa.me/${brand.whatsapp}?text=${encodeURIComponent(
                "Quiero iniciar la práctica LUCIFER."
              )}`}
              target="_blank"
              rel="noopener"
              className="group inline-flex items-center gap-4 rounded-none bg-gold text-obsidian-deep px-8 py-4 text-sm font-medium tracking-[0.22em] uppercase hover:bg-gold-soft transition-all duration-500 drop-shadow-gold"
            >
              <span className="ornament !w-2 !h-2 !shadow-none" />
              {hero.cta}
            </a>
            <a
              href="#manifiesto"
              className="inline-flex items-center gap-3 text-bone/80 text-sm tracking-[0.22em] uppercase hover:text-gold transition-colors duration-500"
            >
              <span className="w-6 h-px bg-current" />
              {hero.ctaSecondary}
            </a>
          </div>
        </div>
        <div className="hero-side col-span-12 md:col-span-3 md:col-start-10 hidden md:block">
          <div className="text-right space-y-2 text-bone/60 text-xs tracking-[0.3em] uppercase">
            <p>{brand.city}</p>
            <p>Un cupo se abre sólo cuando</p>
            <p className="text-gold/80">otro se cierra —</p>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 text-bone/50">
        <span className="text-[10px] tracking-[0.4em] uppercase">Desciende</span>
        <span className="w-px h-14 bg-gradient-to-b from-gold via-gold/40 to-transparent animate-pulse" />
      </div>
    </section>
  );
}
