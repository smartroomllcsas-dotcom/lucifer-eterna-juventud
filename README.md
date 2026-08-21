# LUCIFER · Eterna Juventud

> Landing premium cinemática para Ángel Casallas — coach de estética corporal, alimentación y rutinas hedonistas en Medellín.

**🌐 Producción:** https://lucifer-eterna-juventud.vercel.app
**📦 Repo:** https://github.com/smartroomllcsas-dotcom/lucifer-eterna-juventud
**👤 Cliente:** [@casallas.angel](https://instagram.com/casallas.angel) · +57 313 4135587 · lucifereternajuventud@gmail.com

---

## Contenido de esta documentación

| Documento | Para quién |
|-----------|------------|
| [README.md](README.md) — este archivo | resumen general |
| [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) | dev que hereda el proyecto |
| [docs/CLIENT-GUIDE.md](docs/CLIENT-GUIDE.md) | Ángel / equipo LUCIFER (cambiar textos, precios, contactos) |
| [docs/DEPLOY.md](docs/DEPLOY.md) | redeploy a Vercel + rollback |
| [docs/COST-BREAKDOWN.md](docs/COST-BREAKDOWN.md) | costo de generación + operación |
| [docs/CONTENT.md](docs/CONTENT.md) | copy source-of-truth (todo el texto en un solo lugar) |

## Stack

- **Framework:** Next 15.5 · React 19 · Bun 1.3
- **Estilo:** Tailwind v4 con `@theme` OKLCH (obsidian / gold / blood / bone)
- **Animación:** GSAP 3.15 + ScrollTrigger (text splits, parallax, reveals)
- **Video hero:** Higgsfield Seedance 2.5 (torso griego cinemático) — `<video autoplay muted loop>` nativo
- **Assets:** Higgsfield Soul 2.0 (6 fotos editorial) + Seedance 2.5 (2 videos)
- **Deploy:** Vercel Pro (team `cg-moda`, project `lucifer-eterna-juventud`)
- **Repo:** GitHub `smartroomllcsas-dotcom/lucifer-eterna-juventud`

## Estructura visual

```
Nav (fixed, blur on scroll)
 └─ Hero (video cinemático torso + h1 serif + CTA WhatsApp)
 └─ Manifiesto (word-by-word reveal GSAP)
 └─ 3 Pilares (Preparación / Alimentación / Rutinas)
 └─ Meal Prep (3 tiers pricing + video food + 9 highlights menú)
 └─ Beneficios (5 rows con hover slide)
 └─ Autor (Ángel Casallas + botón Instagram)
 └─ Pricing Ritual (3 meses = $3M COP · desglose por mes)
 └─ Contacto (WhatsApp + email + tel + ciudad)
 └─ Footer
```

## Dev local

```bash
git clone https://github.com/smartroomllcsas-dotcom/lucifer-eterna-juventud
cd lucifer-eterna-juventud
bun install
bun run dev          # http://localhost:3000
```

## Cambiar copy sin tocar código

Todo el texto vive en [`lib/copy.ts`](lib/copy.ts). Guía completa en [docs/CLIENT-GUIDE.md](docs/CLIENT-GUIDE.md).

## Regenerar assets Higgsfield

```bash
higgsfield auth login   # una sola vez
bash scripts/gen-assets.sh
```

## Redeploy

```bash
vercel --prod
```

Detalle en [docs/DEPLOY.md](docs/DEPLOY.md).
