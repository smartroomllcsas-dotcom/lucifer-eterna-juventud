# Costos — LUCIFER Eterna Juventud

## Costo total de generación de assets (una única vez)

Cuenta Higgsfield **Ultra** (4.463 créditos disponibles).

| Asset | Modelo | Créditos c/u | Cantidad | Total |
|-------|--------|-------------:|---------:|------:|
| Fotos editoriales | Soul 2.0 (`text2image_soul_v2`) | 0.12 | 6 | **0.72** |
| Video hero (torso rotando) | Seedance 2.5 (`seedance_2_5`, high bitrate, 5s) | 32.5 | 1 | **32.5** |
| Video hero test (descartable — se usó como fallback) | Seedance 2.5 (standard, 5s) | 32.5 | 1 | **32.5** |
| Video food (mariscos dolly) | Seedance 2.5 (standard, 5s) | 32.5 | 1 | **32.5** |
| **TOTAL** | | | 9 jobs | **~98 créditos** |

En términos monetarios: la cuenta Ultra cuesta ~$99 USD/mes por 4500 créditos = **~$2.16 USD** de generación para todos los assets.

## Costo operativo mensual (recurrente)

| Ítem | Proveedor | Costo |
|------|-----------|-------|
| Hosting frontend | Vercel Hobby | **$0** (hasta 100 GB bandwidth/mes) |
| Dominio | pendiente (Namecheap / Cloudflare / Hostinger) | ~$12 USD/año = **~$1/mes** |
| Regeneración assets | Higgsfield (opcional) | **$0** si no se toca |
| **TOTAL mensual mínimo** | | **~$1 USD/mes** |

## Cuándo subir de plan

**Vercel Hobby → Pro ($20/mes)** cuando cualquiera de:
- Tráfico >100 GB/mes (aprox 6.500 pageviews con este bundle)
- Se agrega dominio commercial (Vercel Hobby prohíbe uso comercial estrictamente)
- Necesidad de más de un colaborador con acceso al dashboard
- Preview deploys automatizados por PR

**Alternativa self-host** cuando bill Vercel Pro supera **$100/mes sostenidos**:
Migrar a Coolify sobre el server de Leonel (Xeon E7 en Tailscale) — costo marginal $0.
Detalle en dossier [Mastery Arquitectura Plataformas 2026 §12](../../../../todo/Referencias/Mastery%20-%20Arquitectura%20Plataformas%202026.md).

## Optimizaciones aplicadas para reducir bandwidth

1. **Imágenes en WebP** — 90-95% menos peso que PNG originales de Higgsfield.
2. **`unoptimized: true`** en `next.config.ts` — evita el pipeline pago de Vercel Image Optimization ($0.05-0.08 / 1K imágenes = trampa billing #1 documentada).
3. **`preload="metadata"`** en los `<video>` — carga solo el header del MP4 hasta que el video entra en viewport, no todo el archivo.
4. **Poster WebP en el hero** — asegura LCP <2s incluso si el video tarda en cargar.
5. **First Load JS: 161 KB** — bien por debajo del threshold ideal 200 KB.

## Estimación de costo por 1.000 pageviews

- Bandwidth por pageview: ~15 MB (video hero 4.7MB descargado 1 vez, video food 1.7MB, WebP ~1.5MB agregados, JS bundle ~250KB descomprimido, etc.)
- 1.000 pageviews × 15 MB = 15 GB
- Vercel Hobby free tier: 100 GB/mes → cubre ~6.500 pageviews mensuales.
- Después: Vercel Pro $20/mes cubre 1 TB (~65.000 pageviews).

## Regenerar todos los assets desde cero

Si Ángel quiere reemplazar toda la estética (ej: cambiar a paleta diferente, otro tipo de cuerpo escultórico):

- 6 fotos Soul 2.0 nuevas: **~1 crédito**
- 2 videos Seedance 2.5 nuevos: **~65 créditos**
- Total: **~66 créditos = ~$1.50 USD**

Prácticamente cero, así que iterar en visuales es totalmente viable.

## Regenerar UGC con Ángel real (cuando entregue sus fotos)

Cuando Ángel entregue 8-12 fotos suyas (regla dura de la memoria de Leonel: nunca UGC AI sin fotos reales del personaje):

1. **Soul-ID training:** ~15 créditos (una vez)
2. **6-10 videos personalizados** con su Soul-ID: 25-30 créditos c/u × 8 = **200-250 créditos**
3. **Total UGC completo:** ~250 créditos = **~$5.50 USD**

Menos que 1 hora de un fotógrafo profesional.
