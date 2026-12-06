"""Generates TOUMAI brand assets (icons, favicons, Open Graph images).

Sources (official, transparent): public/logos/Toumai Holding.png (white & gold)
and public/logos/Favicon.png (navy & gold). Run: python3 scripts/generate-brand.py
Requires Pillow (with raqm) and TTF fonts passed via env or defaults below.
"""
import base64, io, math, os
from PIL import Image, ImageDraw, ImageFilter, ImageFont

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
P = lambda *a: os.path.join(ROOT, *a)
LIGHT = Image.open(P("public/logos/Toumai Holding.png")).convert("RGBA")  # white & gold
NAVY = Image.open(P("public/logos/Favicon.png")).convert("RGBA")  # navy & gold
BG = (10, 21, 38)
GOLD = (212, 175, 55)
FONTS = {
    "display": os.environ.get("FONT_DISPLAY", "/tmp/cormorant-garamond-latin-600-normal.ttf"),
    "light": os.environ.get("FONT_LIGHT", "/tmp/cormorant-garamond-latin-300-normal.ttf"),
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
    """Dark tile with the light symbol (iOS / Android / maskable icons)."""
    out = Image.new("RGBA", (size, size), BG + (255,))
    glow = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    d = ImageDraw.Draw(glow)
    r = size * 0.42
    d.ellipse([size / 2 - r, size / 2 - r, size / 2 + r, size / 2 + r], fill=GOLD + (38,))
    out.alpha_composite(glow.filter(ImageFilter.GaussianBlur(size / 10)))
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


def pattern(draw, w, h, alpha):
    """Sahelian-inspired band of interlocking triangles."""
    step = 36
    for y in (h - 54, 18):
        for i in range(-1, w // step + 2):
            x = i * step
            draw.polygon([(x, y + 18), (x + step / 2, y), (x + step, y + 18)], outline=GOLD + (alpha,))
            draw.polygon([(x + step / 2, y + 18), (x + step, y + 36), (x, y + 36)], outline=GOLD + (alpha // 2,))


def og(locale, tagline, sub, path):
    W, H = 1200, 630
    im = Image.new("RGBA", (W, H), BG + (255,))
    glow = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    gd = ImageDraw.Draw(glow)
    gd.ellipse([140, 60, 760, 680], fill=GOLD + (46,))
    im.alpha_composite(glow.filter(ImageFilter.GaussianBlur(120)))
    lines = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    pattern(ImageDraw.Draw(lines), W, H, 46)
    im.alpha_composite(lines)
    sym = fit(LIGHT, 300)
    im.alpha_composite(sym, (150, (H - sym.height) // 2 - 6))
    d = ImageDraw.Draw(im)
    x0 = 520
    word = ImageFont.truetype(FONTS["display"], 132)
    tracked(d, (x0, 168), "TOUMAI", word, (240, 215, 140), 14)
    ww = tracked_width("TOUMAI", word, 14)
    d.line([(x0 + 4, 338), (x0 + 4 + 120, 338)], fill=GOLD + (255,), width=2)
    if locale == "ar":
        f = ImageFont.truetype(FONTS["ar"], 40)
        f2 = ImageFont.truetype(FONTS["ar"], 26)
        d.text((x0 + ww, 372), tagline, font=f, fill=(245, 240, 230), anchor="ra", direction="rtl", language="ar")
        d.text((x0 + ww, 438), sub, font=f2, fill=(170, 160, 140), anchor="ra", direction="rtl", language="ar")
    else:
        f = ImageFont.truetype(FONTS["light"], 40)
        f2 = ImageFont.truetype(FONTS["sans"], 24)
        d.text((x0 + 2, 366), tagline, font=f, fill=(245, 240, 230))
        d.text((x0 + 4, 440), sub, font=f2, fill=(170, 160, 140))
    small = ImageFont.truetype(FONTS["sans"], 22)
    d.text((x0 + 4, 520), "toumai.td", font=small, fill=GOLD + (255,))
    im.convert("RGB").save(P(path), quality=88, optimize=True, progressive=True)
    print("wrote", path)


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

    og("fr", "Holding · Investissement · Technologie", "Un écosystème d’entreprises né en Afrique", "public/brand/og-fr.jpg")
    og("en", "Holding · Investment · Technology", "An ecosystem of companies born in Africa", "public/brand/og-en.jpg")
    og("ar", "شركة قابضة، استثمار، تكنولوجيا", "منظومة من الشركات وُلدت في أفريقيا", "public/brand/og-ar.jpg")
