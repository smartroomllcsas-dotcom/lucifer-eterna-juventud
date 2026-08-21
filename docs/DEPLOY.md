# Deploy — LUCIFER Eterna Juventud

## Producción actual

- **URL:** https://lucifer-eterna-juventud.vercel.app
- **Alias:** https://lucifer-eterna-juventud-b3zf60v3u-cg-moda.vercel.app
- **Vercel team:** `cg-moda` (smartroomllcsas-2167)
- **GitHub repo:** `smartroomllcsas-dotcom/lucifer-eterna-juventud`
- **Branch autodeploy:** `main`

## Redeploy manual

Desde el folder del proyecto:

```bash
vercel --prod
```

O simplemente `git push origin main` — Vercel detecta el push y redeploya en ~30s (incluido en la integración GitHub → Vercel).

## Preview deploy (para probar antes de subir a prod)

```bash
vercel
```

Genera una URL única `lucifer-eterna-juventud-<hash>-cg-moda.vercel.app` no indexada, perfecta para revisar cambios antes de promover.

## Promover un preview a producción

```bash
vercel promote <deployment-url>
# o desde el dashboard: Deployments → click deployment → Promote to Production
```

## Rollback

```bash
vercel rollback                          # revierte al deployment anterior
vercel rollback <deployment-url>         # revierte a uno específico
```

O desde el dashboard: Deployments → click deployment previo → "Promote to Production".

## Configurar dominio propio

1. Comprar dominio (ej: `lucifereternajuventud.com`)
2. Vercel dashboard → Project → Settings → Domains → Add Domain
3. Pegar el dominio, Vercel te dará DNS records
4. En el registrador (Namecheap / Hostinger / Cloudflare):
   - Agregar record `A` o `CNAME` según instrucción de Vercel
5. Esperar propagación (5min – 24h típicamente <1h)
6. Actualizar `metadataBase` en [`app/layout.tsx`](../app/layout.tsx):
   ```ts
   metadataBase: new URL("https://lucifereternajuventud.com"),
   ```

## Regenerar assets Higgsfield

Requiere CLI `higgsfield` autenticado con la cuenta que pagó el plan Ultra:

```bash
# una sola vez
higgsfield auth login

# regenerar todo
bash scripts/gen-assets.sh
```

El script:
1. Firing en paralelo 6 imágenes Soul 2.0 (0.12 créditos c/u = ~1 crédito total)
2. Espera con polling
3. Descarga los PNG a `public/assets/generated/`
4. **Falta manual:** optimizar a WebP con PIL:
   ```bash
   cd public/assets/generated
   python -c "
   from PIL import Image
   import glob, os
   for f in glob.glob('*.png'):
       im = Image.open(f).convert('RGB')
       w,h = im.size
       if max(w,h) > 1920:
           r = 1920 / max(w,h)
           im = im.resize((int(w*r), int(h*r)), Image.LANCZOS)
       im.save(f.replace('.png','.webp'), 'WEBP', quality=88, method=6)
       os.remove(f)
   "
   mv *.webp ../ && cd .. && rmdir generated
   ```

Para regenerar los videos hero + food:

```bash
# subir imagen de referencia
BODY_ID=$(higgsfield upload create public/assets/body-sculpture.webp --json | python -c "import json,sys; print(json.load(sys.stdin)[0]['id'])")

# fire video
higgsfield generate create seedance_2_5 \
  --prompt "TU_PROMPT_AQUI" \
  --aspect_ratio "16:9" --duration 5 \
  --mode omni_reference --bitrate_mode "high" \
  --image-references "$BODY_ID" \
  --wait --timeout 8m --json > video-out.json

# obtener URL y descargar
URL=$(python -c "import json; print(json.load(open('video-out.json'))['result_url'])")
curl -sSL "$URL" -o public/videos/hero.mp4
```

## Variables de entorno

**Actualmente el sitio no usa ninguna variable de entorno** — es 100% estático.

Si en el futuro se agregan (ej: form backend, analytics):
1. Local: crear `.env.local` (ya está en `.gitignore`)
2. Producción: Vercel → Project Settings → Environment Variables

## Ver logs en producción

```bash
vercel logs <deployment-url>
vercel logs --follow                 # streaming en vivo
```

O desde dashboard: Deployments → click deployment → Logs / Runtime.

## Costos operativos Vercel

Plan **Hobby (gratis):**
- 100 GB de bandwidth/mes
- 100 build hours/mes
- Todos los deploys ilimitados

Este sitio consume:
- ~15 MB por pageview (hero mp4 4.7MB + food 1.7MB + WebP + JS)
- Con 6.500 visitas/mes ya llegás al límite → subir a plan Pro ($20/mes)

Alternativas si el tráfico crece mucho:
- Servir los videos desde Cloudflare R2 ($0.015/GB) o Backblaze B2 ($0.006/GB)
- Self-host en Coolify sobre el server de Leonel (ver dossier Mastery Arquitectura 2026 sección "Cuándo NO usar Vercel")
