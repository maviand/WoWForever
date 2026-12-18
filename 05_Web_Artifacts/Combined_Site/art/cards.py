"""Rebuild Pyrolord's name cards and portraits with the Skyborne art.
Writes into this folder: card_dark.png, card_light.png (1200x860), vault_card.png (900x473),
portrait.png (371x520 RGBA), vault_art.png (RGBA, 878 tall), codex_por.png (112x112)."""
import numpy as np
from PIL import Image, ImageFilter, ImageDraw, ImageFont

ART = Image.open('skyborne_mage.png').convert('RGBA')
ROOT = '../../../02_Artwork/Name_Cards/'
INTER_B = 'C:/Windows/Fonts/Inter-Bold-slnt=0.ttf'
INTER_R = 'C:/Windows/Fonts/Inter-Regular-slnt=0.ttf'


def smooth1d(arr, k=31):
    """median-then-mean filter along axis 0 of an (n,3) array, to drop text and thin lines from a boundary"""
    n = len(arr); out = np.empty_like(arr, dtype=np.float32); h = k // 2
    for i in range(n):
        seg = arr[max(0, i - h):min(n, i + h + 1)]
        out[i] = np.median(seg, axis=0)
    return out


def coons_fill(im, x0, y0, x1, y1):
    """Replace the rectangle with a Coons-patch blend of its (smoothed) edges."""
    a = np.asarray(im.convert('RGB')).astype(np.float32)
    T = smooth1d(a[y0, x0:x1 + 1]); B = smooth1d(a[y1, x0:x1 + 1])
    L = smooth1d(a[y0:y1 + 1, x0]); R = smooth1d(a[y0:y1 + 1, x1])
    W, H = x1 - x0, y1 - y0
    u = (np.arange(W + 1) / W)[None, :, None]; v = (np.arange(H + 1) / H)[:, None, None]
    P = ((1 - v) * T[None] + v * B[None] + (1 - u) * L[:, None] + u * R[:, None]
         - ((1 - u) * (1 - v) * T[0] + u * (1 - v) * T[-1] + (1 - u) * v * B[0] + u * v * B[-1]))
    a[y0:y1 + 1, x0:x1 + 1] = np.clip(P, 0, 255)
    return Image.fromarray(a.astype(np.uint8), 'RGB')


def fill_from_left(im, x0, y0, x1, y1):
    """Fill each row of the rectangle with the (vertically smoothed) colour of its left edge."""
    a = np.asarray(im.convert('RGB')).astype(np.float32)
    L = smooth1d(a[y0:y1 + 1, x0 - 2])
    a[y0:y1 + 1, x0:x1 + 1] = L[:, None, :]
    return Image.fromarray(a.astype(np.uint8), 'RGB')


def place(card, art_h, cx, bottom, glow_rgb, glow_a, shadow_a):
    """Paste the art (scaled to art_h) centred at cx with its feet at bottom, over a soft glow and ground shadow."""
    card = card.convert('RGBA')
    w = round(ART.width * art_h / ART.height)
    art = ART.resize((w, art_h), Image.LANCZOS)
    x, y = cx - w // 2, bottom - art_h
    alpha = art.split()[3]
    pad = 80
    big = Image.new('L', (w + 2 * pad, art_h + 2 * pad), 0); big.paste(alpha, (pad, pad))
    blur = big.filter(ImageFilter.GaussianBlur(28))
    glow = Image.new('RGBA', big.size, glow_rgb + (0,))
    glow.putalpha(blur.point(lambda p: int(p * glow_a)))
    card.alpha_composite(glow, (x - pad, y - pad))
    sh = Image.new('L', (int(w * 0.9), 60), 0)
    ImageDraw.Draw(sh).ellipse((0, 10, sh.width - 1, 50), fill=int(255 * shadow_a))
    sh = sh.filter(ImageFilter.GaussianBlur(10))
    shadow = Image.new('RGBA', sh.size, (0, 0, 0, 0)); shadow.putalpha(sh)
    card.alpha_composite(shadow, (cx - sh.width // 2, bottom - 34))
    card.alpha_composite(art, (x, y))
    return card.convert('RGB')


def roster_card(path, out, glow_rgb, glow_a, shadow_a):
    im = Image.open(path).convert('RGB')
    # old glow, sparkles and pedestal reached left of the main area, around the text: clean those strips
    # from their clean left edge first, so the main blend below starts from clean edges
    im = fill_from_left(im, 668, 150, 704, 642)
    im = fill_from_left(im, 602, 679, 704, 806)
    im = coons_fill(im, 700, 70, 1188, 800)
    im = place(im, 720, 950, 792, glow_rgb, glow_a, shadow_a)
    im.save(out); print('saved', out)


roster_card(ROOT + 'Dark/NameCard_Mage_Dark.png', 'card_dark.png', (90, 150, 255), 0.55, 0.45)
roster_card(ROOT + 'Light/NameCard_Mage_Light.png', 'card_light.png', (120, 170, 230), 0.45, 0.22)

# Card Vault card (900x473): new art on the right, and the two changed text lines redrawn
v = Image.open('vault_NameCard_Mage.webp').convert('RGB')
va = np.asarray(v)
v = coons_fill(v, 505, 12, 888, 462)
v = place(v, 430, 700, 455, (90, 150, 255), 0.55, 0.40)
d = ImageDraw.Draw(v)
# erase the old "GNOME MAGE · MAIN" and "Emberspanner" lines, then draw the new text in the same colours
v = coons_fill(v, 50, 112, 500, 146)
v = coons_fill(v, 50, 208, 500, 280)
d = ImageDraw.Draw(v)
small = ImageFont.truetype(INTER_B, 17)
x = 58
for ch in 'SKYBORNE MAGE · MAIN':
    d.text((x, 120), ch, font=small, fill=(111, 199, 240))
    x += d.textlength(ch, font=small) + 4.2
big = ImageFont.truetype(INTER_B, 54)
d.text((56, 212), 'Cinderspire', font=big, fill=(98, 200, 240))
v.save('vault_card.png'); print('saved vault_card.png')

# portraits
p = ART.copy(); p.thumbnail((371, 520), Image.LANCZOS)
canvas = Image.new('RGBA', (371, 520), (0, 0, 0, 0)); canvas.alpha_composite(p, ((371 - p.width) // 2, 520 - p.height))
canvas.save('portrait.png')
va2 = ART.copy(); va2 = va2.resize((round(ART.width * 878 / ART.height), 878), Image.LANCZOS); va2.save('vault_art.png')
head = ART.crop((ART.width * 0.30, 0, ART.width * 0.70, ART.width * 0.40)).resize((112, 112), Image.LANCZOS)
bgc = Image.new('RGBA', (112, 112), (24, 30, 46, 255)); bgc.alpha_composite(head); bgc.convert('RGB').save('codex_por.png')
print('portraits saved')
