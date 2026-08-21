#!/usr/bin/env bash
# LUCIFER — Higgsfield asset generation. All Soul 2.0 (0.12cr) + Nano Banana (1cr) parallel.
set +e
cd "$(dirname "$0")/.."
OUT="public/assets/generated"
mkdir -p "$OUT"
LOG="$OUT/_generation.log"
: > "$LOG"

# Cinematic prompt template following Higgsfield DoP conventions
gen() {
  local name="$1"; local prompt="$2"; local aspect="${3:-3:4}"
  echo "[$(date +%H:%M:%S)] Firing: $name ($aspect)" >> "$LOG"
  higgsfield generate create text2image_soul_v2 \
    --prompt "$prompt" \
    --aspect_ratio "$aspect" \
    --quality 2k \
    --wait --wait-timeout 8m --wait-interval 5s --json 2>>"$LOG" > "$OUT/$name.json"
  # Extract URL and download
  local url
  url=$(python -c "import json,sys; d=json.load(open('$OUT/$name.json'));
for j in (d if isinstance(d,list) else [d]):
    for r in j.get('results') or []:
        if r.get('url'):
            print(r['url']); sys.exit(0)
    if j.get('url'): print(j['url']); sys.exit(0)" 2>/dev/null)
  if [ -n "$url" ]; then
    echo "[$(date +%H:%M:%S)] Downloading $name from $url" >> "$LOG"
    curl -sSL "$url" -o "$OUT/$name.jpg"
    echo "[$(date +%H:%M:%S)] Done: $name" >> "$LOG"
  else
    echo "[$(date +%H:%M:%S)] FAIL: $name — no URL in response" >> "$LOG"
    head -50 "$OUT/$name.json" >> "$LOG"
  fi
}

# ---- LUCIFER asset briefs (cinematic, editorial, occult luxury) ----

gen "hero-obsidian" \
"Cinematic editorial still. Sculpted marble greek apollo torso in profile, obsidian black background, single divine shaft of golden light cutting diagonally from top-left across the chest, deep chiaroscuro, museum lighting with soft rim, dust particles floating in the light beam. Shot on Hasselblad H6D 100mm macro, f/2.8, Kodak Portra 400 film grain. Palette: obsidian black #08080A, antique gold #C9A961, warm bone. Ultra premium editorial fashion photography, Vogue Italia, Rick Owens aesthetic, sacred and hedonistic." \
"3:4" &

gen "food-smoothie" \
"Overhead editorial food photography. Detox green smoothie in a chiseled clear glass on a dark obsidian slate surface, San Pellegrino bottle blurred in background, ginger root and kiwi slices arranged in a golden ratio composition, a single mint leaf floating on top, condensation droplets glistening. Shot on Phase One IQ4 80mm macro, f/4, soft north-facing window light with a black flag on the shadow side, deep negative space, Kodak Portra 800. Palette: obsidian, jade green, brass gold. Editorial still life, Kinfolk magazine, sacred nourishment." \
"4:3" &

gen "food-seafood" \
"Overhead editorial food photography. Saffron seafood rice with shrimp and mussels served on a matte black ceramic plate, edges dusted with paprika, a single sprig of parsley, brass fork resting at 30 degrees, dark obsidian stone tabletop, drips of olive oil like liquid gold. Shot on Phase One IQ4 80mm, f/5.6, hard side light with dramatic shadows, Cinestill 800T. Palette: obsidian black, saffron gold, blood orange, brass. Editorial gourmet still life, Michelin star aesthetic, sacred feast." \
"4:3" &

gen "food-wrap" \
"Editorial food photography. Mediterranean wrap sliced diagonally revealing colorful vegetables and falafel, arranged on a rough obsidian slate with scattered spices, a small brass bowl of hummus, olive branch shadow across the frame. Shot on Fuji GFX 100 63mm macro, f/4, warm golden hour side lighting, Kodak Portra 400 film grain. Palette: obsidian, terracotta, saffron, olive, warm bone. Editorial gastronomy, sacred nourishment, magazine cover quality." \
"4:3" &

gen "ritual-atmosphere" \
"Cinematic atmospheric wide shot. Dark stone temple interior with a single vertical shaft of golden divine light penetrating through a narrow slit in the ceiling, illuminating floating dust particles and a marble pedestal in the center, deep obsidian shadows framing the composition, chiaroscuro like a Caravaggio painting, no people. Shot on ARRI Alexa 65 with Zeiss Supreme Prime 40mm, f/2.0, cinematic anamorphic 2.39:1. Palette: obsidian black, antique gold shaft, warm bone glow. Sacred hedonism, occult wellness sanctuary, Bathhouse NYC atmosphere." \
"16:9" &

gen "body-sculpture" \
"Editorial fashion photography. Man's sculpted athletic back in profile, torso and shoulders only, cropped at neck and waist, oiled skin catching golden rim light from the right, obsidian black seamless background, deep shadow on the left side, mythological statue quality reminiscent of the Belvedere Torso. Shot on Hasselblad X2D 100mm, f/2.8, single strobe with 20-degree grid from right, no fill, Kodak Portra 400. Palette: obsidian black, warm bronze skin, antique gold rim, deep umber shadow. Editorial luxury body art, sacred anatomy, godlike form." \
"3:4" &

wait
echo "[$(date +%H:%M:%S)] ALL DONE" >> "$LOG"
ls -la "$OUT/"*.jpg 2>/dev/null | tee -a "$LOG"
