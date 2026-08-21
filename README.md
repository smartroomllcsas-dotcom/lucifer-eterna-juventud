# LUCIFER · Eterna Juventud

Landing premium cinemática para Ángel Casallas — coach de estética, alimentación y rutinas hedonistas en Medellín.

**Cliente:** [@casallas.angel](https://instagram.com/casallas.angel) · +57 313 4135587
**Stack:** Next 15 · React 19 · Bun · Tailwind v4 (OKLCH) · GSAP ScrollTrigger · Higgsfield (video hero + assets)

## Estructura
`Nav → Hero video → Manifiesto → 3 Pilares → Meal Prep (tiers + menú) → Beneficios → Autor + IG → Pricing ritual → Contacto WhatsApp → Footer`

## Dev
```bash
bun install
bun run dev        # http://localhost:3000
bun run build
bun run start
```

## Assets
Todos los videos e imágenes fueron generados con Higgsfield (Soul 2.0 + Seedance 2.5).
Regenerar: `bash scripts/gen-assets.sh` (requiere CLI `higgsfield` autenticado).

## Deploy
```bash
vercel --prod
```

## Paleta OKLCH
- `obsidian` `#08080A` · `gold` `#C9A961` · `blood` `#7A1D1D` · `bone` `#EDE4CE`

## Copy central
Toda la voz editorial vive en [`lib/copy.ts`](./lib/copy.ts).
