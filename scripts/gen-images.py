#!/usr/bin/env python3
"""Generate responsive + art-directed image variants for the hero and story.

Reads the original landscape sources in public/ and writes:

* width-described landscape variants (used by srcset), and
* a centre-cropped 9:16 portrait hero crop served to upright screens via
  <picture> art direction.

The untouched originals are used as the largest srcset step, so they are never
overwritten.

Usage:
    python3 scripts/gen-images.py

Requires Pillow (pip install pillow).
"""
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
PUBLIC = ROOT / 'public'
POSTERS = PUBLIC / 'posters'

QUALITY = 80

# Hero landscape srcset widths (px).
HERO_LANDSCAPE_WIDTHS = (640, 1080, 1600)

# Hero portrait art-direction crop. 9:16 matches upright phone/tablet screens so
# object-fit: cover keeps the subject rather than a thin landscape sliver.
HERO_PORTRAIT_RATIO = 9 / 16
# 1080 is a mild upscale of the native 825px crop, for high-DPR phones.
HERO_PORTRAIT_WIDTHS = (540, 720, 825, 1080)
# Horizontal focus of the portrait crop: 0.5 = centred. Nudge towards 0 or 1 if
# the subjects sit off-centre in the source photo.
HERO_PORTRAIT_FOCUS_X = 0.5

# Story backdrop srcset widths (px).
STORY_WIDTHS = (640, 1080, 1600)


def save_jpeg(img, path):
    img.save(path, 'JPEG', quality=QUALITY, optimize=True, progressive=True)
    print(f'wrote {path.relative_to(ROOT)}  {img.size[0]}x{img.size[1]}')


def write_widths(source, widths, out_stem, suffix=''):
    sw, sh = source.size
    for tw in widths:
        th = round(tw * sh / sw)
        resized = source.resize((tw, th), Image.LANCZOS)
        save_jpeg(resized, out_stem.parent / f'{out_stem.name}{suffix}-{tw}.jpg')


def main():
    hero = Image.open(POSTERS / 'jubilee_2018.jpg')
    hw, hh = hero.size

    # Hero landscape srcset
    write_widths(hero, HERO_LANDSCAPE_WIDTHS, POSTERS / 'jubilee_2018')

    # Hero portrait art-direction crop (full height, 9:16 wide, subject-focussed)
    crop_w = min(round(hh * HERO_PORTRAIT_RATIO), hw)
    left = round((hw - crop_w) * HERO_PORTRAIT_FOCUS_X)
    portrait = hero.crop((left, 0, left + crop_w, hh))
    write_widths(
        portrait,
        HERO_PORTRAIT_WIDTHS,
        POSTERS / 'jubilee_2018',
        suffix='-portrait',
    )

    # Story backdrop srcset
    story = Image.open(PUBLIC / 'story-bg.jpg')
    write_widths(story, STORY_WIDTHS, PUBLIC / 'story-bg')


if __name__ == '__main__':
    main()
