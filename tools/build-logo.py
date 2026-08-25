"""Regenerate the logo assets from the supplied source PNG.

    python tools/build-logo.py

Writes:
    src/assets/logo.png           full colour, for light surfaces
    src/assets/logo-reversed.png  cream book, for navy surfaces
    public/logo-mark.png          favicon / touch icon (navy tile)

Why any of this is needed: the supplied file is RGB with a baked-in cream
gradient background and a dark letterbox strip, so it would show as a pale
rectangle on the navy header and footer.

Three rules do the work, each chosen because a simpler one failed:

1. Background removal by SATURATION, not colour distance. The background is a
   gradient running from near-white to pale gold, and pale gold sits close to
   the artwork's own gold — a flat distance threshold either kept the
   background or ate the logo. Light AND washed out is background; dark (navy
   book) or saturated (gold) is artwork.

2. Artefact removal by EDGE CONTACT, not size or colour. The source's
   compression left blobs in the top corners. They are gold-tinted, so a
   colour test spared them, and a size test also deleted the real sparkle
   stars. What separates them: the debris touches the image edge in the top
   third; no real element of the mark does.

3. The reversed variant recolours only the navy book, mapping darkness to
   opacity so its internal shading survives.

Requires Pillow.
"""
import colorsys
from collections import deque
from PIL import Image

SRC = r"C:\Users\HP\Downloads\logo-original.png"
ASSETS = r"c:\Users\HP\Desktop\class_website\third\src\assets"
PUB = r"c:\Users\HP\Desktop\class_website\third\public"
SCRATCH = r"C:\Users\HP\AppData\Local\Temp\claude\c--Users-HP-Desktop-class-website\ef023e50-f824-4473-86ff-4313890d5520\scratchpad"
CREAM = (253, 248, 236)

LIGHT, WASHED, FEATHER = 0.80, 0.34, 0.06


def is_gold(r, g, b):
    h, s, v = colorsys.rgb_to_hsv(r / 255, g / 255, b / 255)
    return 0.06 <= h <= 0.17 and s > 0.35



def strip_corner_debris(im):
    """Remove small blobs anchored in a top corner of the FINAL artwork.

    Measured on the 226x160 output: the artefact is a ~137px blob at
    (207,0)-(220,13) — it touches the top edge AND a side edge. Real elements
    (arcs, star, figure, book) touch at most one edge; the sparkles touch
    none. Colour cannot separate them, because the source gradient tinted the
    debris gold. Scale matters, so this runs on the resized image: at full
    resolution the blob sits a few pixels inboard and the test misses it.
    """
    im = im.copy()
    px = im.load()
    w, h = im.size
    seen = [[False] * w for _ in range(h)]
    removed = 0
    for sy in range(h):
        for sx in range(w):
            if seen[sy][sx] or px[sx, sy][3] == 0:
                continue
            q, comp = deque([(sx, sy)]), []
            seen[sy][sx] = True
            while q:
                x, y = q.popleft()
                comp.append((x, y))
                for dx, dy in ((1,0),(-1,0),(0,1),(0,-1),(1,1),(-1,-1),(1,-1),(-1,1)):
                    nx, ny = x + dx, y + dy
                    if 0 <= nx < w and 0 <= ny < h and not seen[ny][nx] and px[nx, ny][3] > 0:
                        seen[ny][nx] = True
                        q.append((nx, ny))
            xs = [c[0] for c in comp]
            ys = [c[1] for c in comp]
            if len(comp) < 300 and min(ys) <= 2 and (min(xs) <= 2 or max(xs) >= w - 3):
                for x, y in comp:
                    px[x, y] = (255, 255, 255, 0)
                removed += len(comp)
    print("removed", removed, "px of corner debris")
    return im.crop(im.getbbox())


# ---- 1. background removal (saturation rule) ------------------------------
img = Image.open(SRC).convert("RGB")
w, h = img.size
px = img.load()
top = 0
while top < h:
    row = [px[x, top] for x in range(0, w, 8)]
    if sum(sum(p) / 3 for p in row) / len(row) > 60:
        break
    top += 1
if top:
    img = img.crop((0, top, w, h))

img = img.convert("RGBA")
px = img.load()
w, h = img.size
for y in range(h):
    for x in range(w):
        r, g, b, _ = px[x, y]
        hh, s, v = colorsys.rgb_to_hsv(r / 255, g / 255, b / 255)
        if v < LIGHT or s >= WASHED + FEATHER:
            continue
        if s <= WASHED:
            px[x, y] = (255, 255, 255, 0)
        else:
            px[x, y] = (r, g, b, int(255 * (s - WASHED) / FEATHER))

# ---- 2. drop faint pixels, then non-gold small components ------------------
for y in range(h):
    for x in range(w):
        r, g, b, a = px[x, y]
        if 0 < a < 70:
            px[x, y] = (255, 255, 255, 0)

seen = [[False] * w for _ in range(h)]
dropped = 0
for sy in range(h):
    for sx in range(w):
        if seen[sy][sx] or px[sx, sy][3] == 0:
            continue
        comp, q = [], deque([(sx, sy)])
        seen[sy][sx] = True
        gold_px = 0
        while q:
            x, y = q.popleft()
            comp.append((x, y))
            r, g, b, _ = px[x, y]
            if is_gold(r, g, b):
                gold_px += 1
            for dx, dy in ((1,0),(-1,0),(0,1),(0,-1),(1,1),(-1,-1),(1,-1),(-1,1)):
                nx, ny = x + dx, y + dy
                if 0 <= nx < w and 0 <= ny < h and not seen[ny][nx] and px[nx, ny][3] > 0:
                    seen[ny][nx] = True
                    q.append((nx, ny))
        # Keep anything large, and anything predominantly gold (the sparkles).
        if len(comp) >= 400 or gold_px / len(comp) > 0.5:
            continue
        for x, y in comp:
            px[x, y] = (255, 255, 255, 0)
        dropped += 1
print("dropped", dropped, "non-gold artefact components")

img = img.crop(img.getbbox())
img = img.crop(img.getbbox())

target_h = 160
logo = img.resize((round(img.width * target_h / img.height), target_h), Image.LANCZOS)
logo = strip_corner_debris(logo)
logo.save(rf"{ASSETS}\logo.png", optimize=True)
print("logo.png", logo.size)

# ---- 3. reversed variant ---------------------------------------------------
rev = logo.copy()
rp = rev.load()
for y in range(rev.height):
    for x in range(rev.width):
        r, g, b, a = rp[x, y]
        if a == 0:
            continue
        hh, s, v = colorsys.rgb_to_hsv(r / 255, g / 255, b / 255)
        if v < 0.62 and (0.55 <= hh <= 0.75 or s < 0.25):
            lift = 0.55 + 0.45 * (1 - v)
            rp[x, y] = (
                int(CREAM[0] * lift + r * (1 - lift)),
                int(CREAM[1] * lift + g * (1 - lift)),
                int(CREAM[2] * lift + b * (1 - lift)),
                a,
            )
rev.save(rf"{ASSETS}\logo-reversed.png", optimize=True)
print("logo-reversed.png", rev.size)

# Favicon on a solid navy tile: a transparent mark vanishes on a dark browser
# theme, and the navy book needs the reversed art to stay visible on navy.
from PIL import ImageDraw

side = int(max(logo.size) * 1.18)
tile = Image.new("RGBA", (side, side), (27, 42, 91, 255))
scale = (side * 0.78) / rev.width
art = rev.resize((round(rev.width * scale), round(rev.height * scale)), Image.LANCZOS)
tile.alpha_composite(art, ((side - art.width) // 2, (side - art.height) // 2))
mask = Image.new("L", (side, side), 0)
ImageDraw.Draw(mask).rounded_rectangle([0, 0, side - 1, side - 1], radius=int(side * 0.22), fill=255)
tile.putalpha(mask)
tile.resize((180, 180), Image.LANCZOS).save(rf"{PUB}\logo-mark.png", optimize=True)
print("logo-mark.png 180x180 (navy tile)")

for name, src, bg in [("v2-cream", logo, (253, 248, 236)), ("v2-navy", rev, (27, 42, 91))]:
    pad = 20
    c = Image.new("RGBA", (src.width + pad * 2, src.height + pad * 2), bg + (255,))
    c.alpha_composite(src, (pad, pad))
    c.convert("RGB").resize(((src.width + pad * 2) * 2, (src.height + pad * 2) * 2), Image.LANCZOS).save(rf"{SCRATCH}\{name}.png")
print("previews written")
