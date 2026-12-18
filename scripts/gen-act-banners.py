# -*- coding: utf-8 -*-
from PIL import Image, ImageDraw, ImageFilter
import math
import os

W, H = 1600, 900
OUT = os.path.join(os.path.dirname(__file__), "..", "assets")


def lerp(a, b, t):
    return int(a + (b - a) * t)


def add_soft_noise(base, sigma=18, alpha=0.06):
    n = Image.effect_noise((W, H), sigma).convert("RGB")
    n = n.resize((W, H), Image.Resampling.LANCZOS)
    return Image.blend(base, n, alpha)


def icefest():
    im = Image.new("RGB", (W, H))
    dr = ImageDraw.Draw(im)
    for y in range(H):
        t = y / max(H - 1, 1)
        r = lerp(8, 48, t)
        g = lerp(22, 78, t)
        b = lerp(42, 125, t)
        dr.rectangle([0, y, W, y + 1], fill=(r, g, b))

    ov = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    o = ImageDraw.Draw(ov)
    for i in range(85):
        cy = H + 60 - i * 11
        rx = 90 + i * 16
        a = min(42, 6 + i // 2)
        o.ellipse([W // 2 - rx, cy - 40, W // 2 + rx, cy + 220], fill=(95, 185, 255, a))
    im = Image.alpha_composite(im.convert("RGBA"), ov).convert("RGB")

    dr = ImageDraw.Draw(im)
    layers = [
        (
            [
                (0, H + 2),
                (100, H),
                (200, 380),
                (340, 420),
                (480, 280),
                (620, 340),
                (760, 240),
                (900, 310),
                (1040, 260),
                (1180, 330),
                (W, 360),
                (W, H + 2),
            ],
            (118, 162, 198),
        ),
        (
            [
                (0, H + 2),
                (140, H),
                (240, 420),
                (380, 460),
                (520, 340),
                (660, 400),
                (800, 300),
                (940, 370),
                (1080, 320),
                (W, 400),
                (W, H + 2),
            ],
            (158, 198, 228),
        ),
        (
            [
                (0, H + 2),
                (180, H),
                (300, 460),
                (440, 500),
                (580, 380),
                (720, 430),
                (860, 350),
                (1000, 400),
                (W, 430),
                (W, H + 2),
            ],
            (198, 226, 246),
        ),
        (
            [
                (0, H + 2),
                (220, H),
                (360, 500),
                (520, 520),
                (680, 420),
                (840, 460),
                (1000, 400),
                (W, 450),
                (W, H + 2),
            ],
            (225, 240, 252),
        ),
    ]
    for pts, fill in layers:
        dr.polygon(pts, fill=fill)

    for i in range(25):
        x = 80 + (i * 137) % (W - 160)
        y = 60 + (i * 89) % 140
        s = 1 + (i % 3)
        dr.ellipse([x - s, y - s, x + s, y + s], fill=(235, 248, 255))

    for x1, y1, x2, y2 in [
        (120, 400, 280, 320),
        (400, 450, 520, 360),
        (700, 420, 820, 340),
        (1000, 440, 1120, 360),
    ]:
        dr.line([(x1, y1), (x2, y2)], fill=(255, 255, 255), width=2)

    hi = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    h = ImageDraw.Draw(hi)
    h.polygon([(780, 118), (800, 68), (820, 118), (800, 100)], fill=(160, 220, 255, 235))
    h.rectangle([794, 118, 806, 165], fill=(70, 130, 175, 245))
    im = Image.alpha_composite(im.convert("RGBA"), hi).convert("RGB")

    im = add_soft_noise(im, 22, 0.055)
    glow = im.filter(ImageFilter.GaussianBlur(radius=1.2))
    im = Image.blend(im, glow, 0.12)
    im = im.filter(ImageFilter.UnsharpMask(radius=1.2, percent=130, threshold=3))
    im.save(os.path.join(OUT, "home-act-icefest.png"), "PNG", compress_level=6)


def flower_bugu():
    im = Image.new("RGB", (W, H))
    dr = ImageDraw.Draw(im)
    for y in range(H):
        t = y / max(H - 1, 1)
        r = lerp(140, 48, t)
        g = lerp(210, 115, t)
        b = lerp(238, 145, t)
        dr.rectangle([0, y, W, y + 1], fill=(r, g, b))

    hill = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    h = ImageDraw.Draw(hill)
    h.polygon(
        [
            (0, 560),
            (280, 450),
            (520, 500),
            (760, 400),
            (1000, 460),
            (1280, 380),
            (W, 420),
            (W, H + 2),
            (0, H + 2),
        ],
        fill=(42, 108, 102, 248),
    )
    h.polygon(
        [
            (0, 620),
            (360, 530),
            (620, 570),
            (880, 490),
            (1100, 530),
            (W, 480),
            (W, H + 2),
            (0, H + 2),
        ],
        fill=(58, 125, 115, 235),
    )
    im = Image.alpha_composite(im.convert("RGBA"), hill).convert("RGB")

    def petal_layer(cx, cy, R, col, a):
        layer = Image.new("RGBA", (W, H), (0, 0, 0, 0))
        ld = ImageDraw.Draw(layer)
        for ang in range(0, 360, 45):
            rad = math.radians(ang)
            px = cx + math.cos(rad) * R * 0.45
            py = cy + math.sin(rad) * R * 0.45
            ld.ellipse(
                [px - R * 0.55, py - R * 0.35, px + R * 0.55, py + R * 0.35],
                fill=(*col, a),
            )
        return layer

    blooms = [
        (280, 415, 52),
        (360, 380, 38),
        (450, 425, 44),
        (640, 400, 56),
        (740, 365, 34),
        (820, 410, 40),
        (960, 390, 50),
        (1080, 360, 36),
        (1180, 400, 42),
        (520, 440, 48),
    ]
    im_rgba = im.convert("RGBA")
    for cx, cy, R in blooms:
        for k, (col, a) in enumerate(
            [
                ((95, 165, 210), 200),
                ((130, 195, 230), 150),
                ((175, 220, 245), 100),
            ]
        ):
            r = R - k * 12
            if r < 8:
                continue
            im_rgba = Image.alpha_composite(im_rgba, petal_layer(cx, cy, r, col, a))
    im = im_rgba.convert("RGB")

    dr = ImageDraw.Draw(im)
    for cx, cy, rx, ry in [(300, 150, 125, 52), (900, 120, 155, 58)]:
        dr.ellipse(
            [cx - rx, cy - ry, cx + rx, cy + ry],
            fill=(255, 255, 255),
            outline=(210, 235, 255),
        )
    dr.polygon([(785, 255), (800, 210), (815, 255), (800, 235)], fill=(95, 175, 215))

    im = add_soft_noise(im, 20, 0.05)
    glow = im.filter(ImageFilter.GaussianBlur(radius=0.9))
    im = Image.blend(im, glow, 0.1)
    im = im.filter(ImageFilter.UnsharpMask(radius=1.0, percent=125, threshold=3))
    im.save(os.path.join(OUT, "home-act-flower-bugu.png"), "PNG", compress_level=6)


if __name__ == "__main__":
    icefest()
    flower_bugu()
    print("ok", W, H)
