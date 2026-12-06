"""Generates TOUMAI brand assets (icons, favicons, Open Graph images).

Sources (official, transparent): public/logos/Toumai Holding.png (white & gold)
and public/logos/Favicon.png (navy & gold). Run: python3 scripts/generate-brand.py
Requires Pillow (with raqm) and TTF fonts passed via env or defaults below.
"""
import base64, io, math, os
from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
P = lambda *a: os.path.join(ROOT, *a)
LIGHT = Image.open(P("public/logos/Toumai Holding.png")).convert("RGBA")  # white & gold
NAVY = Image.open(P("public/logos/Favicon.png")).convert("RGBA")  # navy & gold
BG = (10, 21, 38)
GOLD = (201, 165, 76)
GOLD_LIGHT = (225, 199, 135)
IVORY = (246, 243, 236)
SAND = (205, 212, 223)
# TTF versions of the site fonts (convert the woff2 files in src/fonts with fontTools).
FONTS = {
    "display": os.environ.get("FONT_DISPLAY", "/tmp/eb-garamond-latin-500-normal.ttf"),
    "light": os.environ.get("FONT_LIGHT", "/tmp/eb-garamond-latin-400-normal.ttf"),
    "sans": os.environ.get("FONT_SANS", "/tmp/manrope-latin-wght-normal.ttf"),
    "ar": os.environ.get("FONT_AR", "/tmp/noto-ar.ttf"),
}


def trim(im):
    return im.crop(im.getbbox())


def fit(im, size):
    im = trim(im)
    im.thumbnail((size, size), Image.LANCZOS)
    return im


def tile(size, symbol, pad):
    """Flat navy tile with the light symbol (iOS / Android / maskable icons)."""
    out = Image.new("RGBA", (size, size), BG + (255,))
    s = fit(symbol, int(size * (1 - 2 * pad)))
    out.alpha_composite(s, ((size - s.width) // 2, (size - s.height) // 2))
    return out


def save_png(im, path):
    im.save(P(path), optimize=True)
    print("wrote", path)


def b64(im):
    buf = io.BytesIO()
    im.save(buf, "PNG", optimize=True)
    return base64.b64encode(buf.getvalue()).decode()


def tracked(draw, xy, text, font, fill, track):
    x, y = xy
    for ch in text:
        draw.text((x, y), ch, font=font, fill=fill)
        x += font.getlength(ch) + track


def tracked_width(text, font, track):
    return sum(font.getlength(c) for c in text) + track * (len(text) - 1)


def og(locale, tagline, legal, path):
    """Flat navy card: symbol, wordmark, tagline, legal name. No ornaments."""
    W, H = 1200, 630
    im = Image.new("RGBA", (W, H), BG + (255,))
    sym = fit(LIGHT, 250)
    rtl = locale == "ar"
    sx = W - 110 - sym.width if rtl else 110
    im.alpha_composite(sym, (sx, (H - sym.height) // 2))
    d = ImageDraw.Draw(im)
    word = ImageFont.truetype(FONTS["display"], 96)
    ww = tracked_width("TOUMAI", word, 18)
    x0 = 430
    if rtl:
        right = W - 430
        tracked(d, (right - ww, 150), "TOUMAI", word, GOLD_LIGHT, 18)
        f = ImageFont.truetype(FONTS["ar"], 38)
        y = 290
        for line in wrap(tagline, f, 650):
            d.text((right, y), line, font=f, fill=IVORY, anchor="ra", direction="rtl", language="ar")
            y += 62
    else:
        tracked(d, (x0, 150), "TOUMAI", word, GOLD_LIGHT, 18)
        f = ImageFont.truetype(FONTS["light"], 40)
        y = 290
        for line in wrap(tagline, f, 660):
            d.text((x0, y), line, font=f, fill=IVORY)
            y += 54
    small = ImageFont.truetype(FONTS["sans"], 22)
    foot = f"{legal}   toumai.td"
    if rtl:
        d.text((W - 430, 530), foot, font=small, fill=SAND, anchor="ra")
    else:
        d.text((x0, 530), foot, font=small, fill=SAND)
    im.convert("RGB").save(P(path), quality=88, optimize=True, progressive=True)
    print("wrote", path)


def wrap(text, font, width):
    words, lines, cur = text.split(), [], ""
    for w in words:
        t = f"{cur} {w}".strip()
        if font.getlength(t) <= width or not cur:
            cur = t
        else:
            lines.append(cur)
            cur = w
    return lines + [cur]


if __name__ == "__main__":
    os.makedirs(P("public/brand"), exist_ok=True)
    sym = trim(LIGHT)
    sym.save(P("public/brand/toumai-symbol.png"), optimize=True)
    w = fit(LIGHT, 512)
    w.save(P("public/brand/toumai-symbol.webp"), quality=90)
    print("wrote brand symbol")

    save_png(tile(180, LIGHT, 0.16), "public/apple-touch-icon.png")
    save_png(tile(192, LIGHT, 0.14), "public/android-chrome-192x192.png")
    save_png(tile(512, LIGHT, 0.14), "public/android-chrome-512x512.png")
    save_png(tile(512, LIGHT, 0.24), "public/maskable-icon-512.png")
    # Small favicons: navy & gold symbol, centred, transparent.
    for s in (16, 32, 48, 64):
        canvas = Image.new("RGBA", (s, s), (0, 0, 0, 0))
        m = fit(NAVY, s)
        canvas.alpha_composite(m, ((s - m.width) // 2, (s - m.height) // 2))
        save_png(canvas, f"public/favicon-{s}x{s}.png")
    ico = [Image.open(P(f"public/favicon-{s}x{s}.png")) for s in (16, 32, 48)]
    ico[2].save(P("public/favicon.ico"), sizes=[(16, 16), (32, 32), (48, 48)])
    print("wrote public/favicon.ico")
    # Adaptive SVG favicon: navy & gold on light UI, white & gold on dark UI.
    light64 = Image.new("RGBA", (64, 64), (0, 0, 0, 0)); m = fit(LIGHT, 64); light64.alpha_composite(m, ((64 - m.width) // 2, (64 - m.height) // 2))
    navy64 = Image.open(P("public/favicon-64x64.png"))
    svg = f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" role="img" aria-label="TOUMAI">
<style>.d{{display:none}}@media (prefers-color-scheme:dark){{.l{{display:none}}.d{{display:inline}}}}</style>
<image class="l" width="64" height="64" href="data:image/png;base64,{b64(navy64)}"/>
<image class="d" width="64" height="64" href="data:image/png;base64,{b64(light64)}"/>
</svg>"""
    open(P("public/favicon.svg"), "w").write(svg)
    print("wrote public/favicon.svg")

    legal = "TOUMAI HOLDING CAPITAL"
    og("fr", "Une holding africaine qui bâtit des entreprises, investit dans les opportunités et fait progresser la technologie.", legal, "public/brand/og-fr.jpg")
    og("en", "An African holding company building businesses, investing in opportunities, and advancing technology.", legal, "public/brand/og-en.jpg")
    og("ar", "شركة قابضة أفريقية تبني الشركات، وتستثمر في الفرص، وتدفع التكنولوجيا إلى الأمام", legal, "public/brand/og-ar.jpg")
