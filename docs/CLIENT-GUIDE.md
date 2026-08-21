# Guía para el equipo LUCIFER

> Cómo mantener y actualizar el sitio sin tocar código complicado.

Todo el **texto visible** del sitio vive en un solo archivo: [`lib/copy.ts`](../lib/copy.ts).
Cambiar copy toma 30 segundos.

---

## 1. Cambiar precios / paquetes de comida (Meal Prep)

Abrir `lib/copy.ts` y buscar `mealTiers`:

```ts
export const mealTiers = [
  {
    label: "1 día",
    days: "5 comidas",
    priceUSD: 60,
    priceCOP: "276.000",      // ← cambiar aquí
    perks: ["Prueba la experiencia", "Ingredientes premium", "Entrega en Medellín"],
    highlight: false,
  },
  { label: "1 semana", ..., priceCOP: "1.187.500", ... },
  { label: "1 mes",    ..., priceCOP: "4.140.000", ... },
];
```

- `label` y `days` = texto grande y subtítulo del tier
- `priceUSD` / `priceCOP` = precio mostrado
- `perks` = viñetas (agregar/quitar items del array libremente)
- `highlight: true` en un tier = marcado "Recomendado" con borde dorado

## 2. Cambiar el precio del ritual de 3 meses

Buscar `inversion` en `lib/copy.ts`:

```ts
export const inversion = {
  packagePrice: "3.000.000",       // ← COP total 3 meses
  packagePriceUSD: "750",          // ← USD equivalente
  months: [
    { n: "Mes 01", title: "...", priceCOP: "$300K – $500K" },
    { n: "Mes 02", title: "...", priceCOP: "$1.0M – $1.2M" },
    { n: "Mes 03", title: "...", priceCOP: "$450K" },
  ],
  continuidad: "Meses siguientes a discreción...",
};
```

## 3. Cambiar el teléfono / email / Instagram

Buscar `brand` (arriba del archivo):

```ts
export const brand = {
  name: "LUCIFER",
  tagline: "Eterna Juventud",
  city: "Medellín, Colombia",
  phone: "+57 313 4135587",              // ← cambiar
  whatsapp: "573134135587",              // ← sin +, sin espacios, sólo dígitos
  email: "lucifereternajuventud@gmail.com",
  instagram: "casallas.angel",
  instagramUrl: "https://instagram.com/casallas.angel",
};
```

El campo `whatsapp` alimenta TODOS los botones "Escribir por WhatsApp" del sitio. Debe estar en formato internacional sin `+` ni espacios (ej: Colombia = `57` + número).

## 4. Cambiar los platos del menú visible

Buscar `menuHighlights`:

```ts
export const menuHighlights = [
  { name: "Detox Smoothie", type: "Vegano", moment: "Ritual matutino" },
  ...
];
```

Cada objeto es una fila. `type` puede ser "Vegano" o "Pescados & Mariscos". `moment` es el subtítulo que aparece a la derecha.

## 5. Cambiar la bio del autor (Ángel Casallas)

Buscar `autor`:

```ts
export const autor = {
  headline: "Ángel Casallas",
  role: "Medicina forense · Excampeón de artes marciales · Modelo · Actor",
  body: [
    "Un cuerpo construido — y una biología conocida — a lo largo de décadas de práctica.",
    "LUCIFER no es una tendencia. Es la síntesis de una vida dedicada a comprender...",
    "Cada práctica se enseña de forma directa, personal y silenciosa. Un cupo se abre sólo cuando otro se cierra.",
  ],
};
```

Cada string en `body` es un párrafo separado.

## 6. Cambiar el manifiesto o los 3 pilares

Mismo archivo, secciones `manifiesto` y `pilares`. Estructura auto-explicativa.

Los 3 pilares son:
- I. Preparación Física
- II. Alimentación para Dioses
- III. Rutinas Hedonistas

Cada uno tiene `title`, `subtitle`, `body`, `tag`, `asset` (ruta a la imagen) y `ornament` (símbolo alquímico ⚔ ♁ ☉).

## 7. Cambiar las imágenes

Las 6 imágenes viven en `public/assets/*.webp`. Para reemplazarlas:

- Mantener los mismos nombres de archivo (así no toca cambiar código)
- Formato preferido: WebP (más liviano que PNG/JPG)
- Dimensiones aproximadas: 1500×2000px hero/body · 1500×1125px comida · 1920×1080px atmósfera

Si querés regenerar todas con Higgsfield con nuevos prompts, ver [DEPLOY.md](DEPLOY.md#regenerar-assets).

## 8. Cambiar los videos

Los 2 videos viven en `public/videos/hero.mp4` y `public/videos/food.mp4`.

Para reemplazarlos:
- Mantener nombre de archivo
- Formato: MP4 h.264 (compatible con todos los navegadores)
- Resolución máx recomendada: 1280×720 (720p es suficiente porque van muteados en autoplay)
- Duración: 5–10 segundos (loop infinito)

## 9. Publicar los cambios

Después de editar cualquier texto, dos opciones:

**Opción A · Con GitHub Desktop (recomendado para no-devs):**
1. Abrir GitHub Desktop
2. Ver el cambio en `lib/copy.ts`
3. Escribir un mensaje corto (ej: "cambio precios septiembre")
4. Click "Commit to main"
5. Click "Push origin"
6. Vercel detecta el push y redeploya automático en ~30 segundos

**Opción B · Terminal (para devs):**
```bash
git add lib/copy.ts
git commit -m "cambio precios septiembre"
git push
```

## 10. Ver el sitio en producción

- 🌐 https://lucifer-eterna-juventud.vercel.app
- Panel Vercel para logs / dominios: https://vercel.com/cg-moda/lucifer-eterna-juventud

---

## Preguntas frecuentes

**¿Cómo veo si el sitio se actualizó?**
Panel Vercel → pestaña "Deployments" → el último debe decir "Ready" en verde.

**¿Cómo agrego un dominio propio (ej: lucifereternajuventud.com)?**
1. Comprar dominio (Namecheap / Hostinger / Google Domains)
2. Vercel → Project Settings → Domains → Add
3. Copiar los DNS records que Vercel dé
4. Pegar en el panel del registrador de dominios
5. Espera 5-60 minutos → dominio activo

**¿Puedo agregar más secciones?**
Sí — pero eso ya requiere un dev. Crear un nuevo archivo en `components/`, importarlo en `app/page.tsx`.

**¿El WhatsApp funciona en móvil?**
Sí, abre WhatsApp directo con mensaje pre-cargado. Testeado en Android + iOS Safari.

**¿Cuánto cuesta mantenerlo?**
- Vercel: **$0/mes** en plan Hobby (basta para tráfico bajo-medio)
- Dominio: ~$12 USD/año
- Regenerar assets Higgsfield: variable — ver [COST-BREAKDOWN.md](COST-BREAKDOWN.md)
