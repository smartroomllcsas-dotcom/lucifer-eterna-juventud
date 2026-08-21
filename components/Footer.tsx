import { brand } from "@/lib/copy";

export default function Footer() {
  return (
    <footer className="relative py-10 md:py-14 px-6 md:px-10 border-t border-gold/10">
      <div className="mx-auto max-w-[1400px] flex flex-col md:flex-row items-center justify-between gap-6">
        <p className="font-serif italic text-lg text-bone/60 tracking-widest-plus">
          {brand.name} · {brand.tagline}
        </p>
        <p className="text-[10px] tracking-[0.32em] uppercase text-bone/40">
          © {new Date().getFullYear()} · Una práctica única y secreta · {brand.city}
        </p>
        <p className="text-[10px] tracking-[0.32em] uppercase text-gold/50">
          Sin esteroides · Sin cirugías
        </p>
      </div>
    </footer>
  );
}
