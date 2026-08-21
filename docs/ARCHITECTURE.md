# Architecture — LUCIFER Eterna Juventud

## Filosofía de diseño

**Positioning del cliente:** luxury / hedonista / gnóstica. **No** es fitness bro (competencia Balance Food / Comida Fit / Help Master hace eso — mala referencia). Es más cercana a Rick Owens · Aesop · Bathhouse NYC · Equinox Iconoclast.

**Patrón visual copiado del reel Instagram [Da8J4U3i3nm](https://www.instagram.com/reel/Da8J4U3i3nm/):**
- Producto/hero flotando en void negro puro (sin ambient, sin ground plane)
- Eyebrow serif corto arriba
- H1 dominante serif italic
- Micro-CTA rectangular gold + secondary link con underscore
- Copy lateral con datos de origen/exclusividad

## Stack decisions

### Por qué NO usé Three.js / R3F
Primera iteración tenía un `<Canvas>` con dodecahedron dorado rotando (MeshTransmissionMaterial). El cliente lo rechazó: **"el diamante no tiene nada que ver con LUCIFER"**. Cierto.

Sustitución: `<video autoPlay muted loop playsInline>` con MP4 generado por Higgsfield Seedance 2.5 usando la imagen `body-sculpture.webp` como `image_references` (mode `omni_reference`). Pesa 4.7MB, se cachea agresivo por CloudFront, LCP con poster fallback WebP (169KB).

Ventajas del video nativo vs R3F:
- Bundle 800KB más liviano (drei + three eliminados)
- Loop infinito sin CPU cost
- Poster fallback instantáneo para LCP
- Coherencia visual con el brand (torso escultórico ≠ diamante random)

### Por qué Tailwind v4 con `@theme` (no config.js)
Tailwind v4 introdujo tokens CSS-first. Los OKLCH quedan en [`app/globals.css`](../app/globals.css):

```css
@theme {
  --color-obsidian: oklch(0.12 0.005 250);
  --color-gold: oklch(0.75 0.11 85);
  --color-blood: oklch(0.42 0.14 25);
  --color-bone: oklch(0.93 0.02 82);
  --font-serif: "Cormorant Garamond", ...;
  --font-sans: "Inter", ...;
}
```

Cero JS config, hot-reload instantáneo, y las clases `bg-gold text-obsidian-deep` funcionan sin `tailwind.config.ts`.

### Por qué GSAP y no Framer Motion
Framer Motion cubre entradas y layout animations. GSAP ScrollTrigger cubre timeline scroll-linked, pin/parallax, text splits — que es lo que dominan sitios cinemáticos (Awwwards, FWA). Ambas están instaladas pero **99% del sitio usa GSAP**. Framer Motion queda para futuras micro-interacciones.

Patrones aplicados:
- **Line-by-line reveal hero** con `clipPath` mask + `yPercent: 110`
- **Word-by-word reveal manifiesto** con `opacity` scrubbed
- **Parallax paralelo** en cards de pilares
- **Pin + fade + scale** en el video hero al hacer scroll

### Por qué Cormorant Garamond y no Fraunces
Cormorant tiene más contrast/spike, más "editorial de arte / museo / manuscrito alquímico" — perfecto para "eterna juventud". Fraunces es más moderno y modular pero se ve más "tech startup 2026".

Si el cliente prefiere algo más moderno, cambiar en [`app/layout.tsx`](../app/layout.tsx):
```ts
import { Fraunces } from "next/font/google";  // reemplazar Cormorant_Garamond
```

## Assets

### Imágenes (Higgsfield Soul 2.0 · 0.12 créditos c/u)
| Archivo | Sección | Dimensiones optimizadas |
|---------|---------|-------------------------|
| `hero-obsidian.webp` | poster hero fallback | 169 KB · 3:4 |
| `body-sculpture.webp` | Autor + hero video ref | 147 KB · 3:4 |
| `food-smoothie.webp` | MealPrep tier 1 | 292 KB · 4:3 |
| `food-seafood.webp` | MealPrep tier 2 + food video poster | 490 KB · 4:3 |
| `food-wrap.webp` | MealPrep tier 3 | 339 KB · 4:3 |
| `ritual-atmosphere.webp` | Pilar III + Pricing bg | 80 KB · 16:9 |

Originalmente PNG ~3-5MB c/u de Higgsfield, comprimidas a WebP 88 quality con PIL (Python) — reducción 90-95%.

### Videos (Higgsfield Seedance 2.5 · 32.5 créditos c/u)
| Archivo | Uso | Tamaño |
|---------|-----|--------|
| `hero.mp4` | Hero cinemático torso rotando | 4.7 MB · 5s · 16:9 · 720p |
| `food.mp4` | MealPrep dolly-down mariscos | 1.7 MB · 5s · 16:9 · 720p |

## Rendimiento

Build report (build de producción `bun run build`):

```
Route (app)                     Size    First Load JS
┌ ○ /                          58 kB          161 kB
└ ○ /_not-found                994 B          104 kB
+ First Load JS shared          103 kB
```

- Todas las rutas prerender **static** (○) — sin SSR runtime, sin cold starts.
- 58 KB de código de página + 103 KB shared bundle = 161 KB First Load JS.
- LCP objetivo <2.5s → asegurado por poster WebP 169 KB del hero.
- Assets `unoptimized: true` en `next.config.ts` para evitar el pipeline pago de Vercel Image Optimization (trampa billing conocida — ver [Mastery Arquitectura 2026](../../../../../todo/Referencias/Mastery%20-%20Arquitectura%20Plataformas%202026.md)).

## Directorio

```
lucifer-eterna-juventud/
├─ app/
│  ├─ globals.css        # Tailwind v4 + tokens OKLCH + reset + animations
│  ├─ layout.tsx         # fonts + metadata + OG + SEO
│  └─ page.tsx           # compone las 10 secciones
├─ components/
│  ├─ Autor.tsx          # Ángel Casallas + IG link
│  ├─ Beneficios.tsx     # 5 rows con hover slide
│  ├─ Contacto.tsx       # WhatsApp + email CTAs
│  ├─ Footer.tsx
│  ├─ HeroLucifer.tsx    # video hero + GSAP reveal
│  ├─ Manifiesto.tsx     # word-by-word GSAP scrub
│  ├─ MealPrep.tsx       # 3 tiers + food video + 9 highlights
│  ├─ Nav.tsx            # fixed nav con blur on scroll
│  ├─ Pilares.tsx        # 3 cards con parallax paralelo
│  └─ PricingRitual.tsx  # 3 meses breakdown + CTA principal
├─ lib/
│  └─ copy.ts            # ⭐ TODO el texto del sitio
├─ public/
│  ├─ assets/            # 6 WebP Higgsfield
│  ├─ videos/            # 2 MP4 Higgsfield
│  └─ favicon.svg        # ✦ triángulo alquímico + círculo dorado
├─ scripts/
│  └─ gen-assets.sh      # regenerar imágenes Higgsfield
└─ docs/                 # esta carpeta
```

## Decisiones descartadas

- **R3F 3D torso GLB via Hunyuan3D** — considerado, más caro y frame-rate alto en Windows. Sustituido por video MP4 pre-renderizado.
- **Kling 3.0 video** — no disponible en mi cuenta Higgsfield CLI (Ultra plan). Usé Seedance 2.5 que es más barato y suficientemente cinematográfico.
- **Prisma / DB** — no aplica, landing 100% estática sin form backend (todo va por WhatsApp deep-link).
- **CMS headless (Sanity, Contentful)** — over-engineering para una landing. Copy en `lib/copy.ts` es suficiente y editable por dev en 30s.
- **i18n** — mercado Medellín, español only. Si Ángel quiere inglés después, se agrega `app/en/page.tsx`.

## Referencias externas usadas

- [Blueprint Sitio 3D Inmersivo 2026](../../../../todo/Referencias/Librerias%20de%20Dise%C3%B1o%202026/Blueprint%20Sitio%203D%20Inmersivo%20-%20Estructura%20Solida.md)
- [Mastery Stack Moderno 2026](../../../../todo/Referencias/Mastery%20-%20Stack%20Moderno%202026.md)
- [Higgsfield MCP + CLI dossier](../../../../todo/Referencias/Higgsfield%20MCP.md)
- Reel Instagram `Da8J4U3i3nm` — patrón Rolex Day-Date que Leonel mostró para orientar el hero
