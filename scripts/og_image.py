"""Builds the 1200x630 link-preview card (public/images/og-card.png) from the site's own assets:
the navy surface, the gold hexagon, the cut-out portrait and the name, laid out like the home hero.
Run with `npm run og-image` after changing the portrait or the name. Needs Pillow."""
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public/images/og-card.png"
PORTRAIT = ROOT / "public/images/portrait.webp"

W, H = 1200, 630
NAVY = (11, 16, 32)
GOLD = (255, 215, 0)
WHITE = (255, 255, 255)

S = 2  # draw at 2x and downsample, for smooth hexagon edges and text
img = Image.new("RGB", (W * S, H * S), NAVY)
d = ImageDraw.Draw(img)


def font(size, bold=True):
    # Helvetica Neue ships with macOS; Geist (the site face) is woff2 only, which Pillow can't read.
    return ImageFont.truetype("/System/Library/Fonts/HelveticaNeue.ttc", size * S, index=1 if bold else 0)


# Gold hexagon, pointy-top, same proportions as .mark-face on the home page.
hx, hy, hw, hh = 80, 96, 380, 438
hexagon = [(hx + hw * x, hy + hh * y) for x, y in ((.5, 0), (1, .25), (1, .75), (.5, 1), (0, .75), (0, .25))]
d.polygon([(x * S, y * S) for x, y in hexagon], fill=GOLD)

# Portrait stands in front of the hexagon and rises past its top; below the top edge it is
# clipped to the hexagon's lower outline, as on the site.
size = int(hw * 1.18)
face = Image.open(PORTRAIT).convert("RGBA").resize((size * S, size * S), Image.LANCZOS)
px, py = hx + (hw - size) // 2, hy + hh - size
mask = Image.new("L", img.size, 0)
md = ImageDraw.Draw(mask)
clip = [(hx, -1000), (hx + hw, -1000), (hx + hw, hy + hh * .75), (hx + hw * .5, hy + hh), (hx, hy + hh * .75)]
md.polygon([(x * S, y * S) for x, y in clip], fill=255)
layer = Image.new("RGBA", img.size, (0, 0, 0, 0))
layer.paste(face, (px * S, py * S), face)
alpha = Image.composite(layer.getchannel("A"), Image.new("L", img.size, 0), mask)
layer.putalpha(alpha)
img.paste(layer, (0, 0), layer)

# Name, two lines, gold full stop. Sizes are large on purpose: LinkedIn and others re-encode the
# card and show it around 550px wide, which turns anything small into mush. No URL line, since
# every preview already prints the domain under the image.
tx = 520
big = font(122)
d.text((tx * S, 130 * S), "Avihay", font=big, fill=WHITE)
d.text((tx * S, 262 * S), "Ben David", font=big, fill=WHITE)
dot_x = tx * S + d.textlength("Ben David", font=big)
d.text((dot_x, 262 * S), ".", font=big, fill=GOLD)

d.rectangle((tx * S, 425 * S, (tx + 64) * S, 431 * S), fill=GOLD)
d.text((tx * S, 452 * S), "Full Stack Developer", font=font(56), fill=WHITE)

img.resize((W, H), Image.LANCZOS).save(OUT, optimize=True)
print(f"wrote {OUT.relative_to(ROOT)}")
