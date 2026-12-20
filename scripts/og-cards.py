"""Make the 1200x630 JPEG social cards in public/images/og/.

Every photo a page passes to BaseLayout as `image` (the work-* and news-*
WebPs) gets a centre-cropped twin there, and og.webp becomes og.jpg.
Needs Pillow:  pip install pillow  then  python scripts/og-cards.py
"""
from pathlib import Path

from PIL import Image

IMAGES = Path(__file__).resolve().parent.parent / 'public' / 'images'
SIZE = (1200, 630)


def card(src: Path, dst: Path) -> None:
    im = Image.open(src).convert('RGB')
    w, h = im.size
    tw, th = w, round(w * SIZE[1] / SIZE[0])
    if th > h:
        tw, th = round(h * SIZE[0] / SIZE[1]), h
    left, top = (w - tw) // 2, (h - th) // 2
    im = im.crop((left, top, left + tw, top + th)).resize(SIZE, Image.LANCZOS)
    dst.parent.mkdir(exist_ok=True)
    im.save(dst, 'JPEG', quality=84, optimize=True, progressive=True)
    print(f'{dst.relative_to(IMAGES.parent)}  {dst.stat().st_size // 1024} KB')


card(IMAGES / 'og.webp', IMAGES / 'og.jpg')
for src in sorted([*IMAGES.glob('work-*.webp'), *IMAGES.glob('news-*.webp')]):
    card(src, IMAGES / 'og' / f'{src.stem}.jpg')
