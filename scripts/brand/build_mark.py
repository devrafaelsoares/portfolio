"""Gera o símbolo Rota e os ícones do site em public/ e docs/brand/.

Uso: python3 scripts/brand/build_mark.py

Requer rsvg-convert e ImageMagick (magick). As cores vêm do :root do site
(src/assets/styles/_variables.scss).
"""

from __future__ import annotations

import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
PUBLIC = ROOT / "public"
BRAND = ROOT / "docs" / "brand"

BG_PRIMARY = "#0f1216"
BG_SECONDARY = "#13171c"
BG_TERTIARY = "#1a1f26"
TEXT_PRIMARY = "#f1f5f9"
ACCENT = "#075fe4"
ACCENT_HOVER = "#5b9dff"

# Grade 64, traço 10, raio 4 (--radius-md). Caixa do símbolo: x 16.5–47.5, y 9–55.
STEM = "M16.5 55V13a4 4 0 0 1 4-4H35.5V19H26.5V55Z"
ARM = (37.5, 9, 10, 10)  # x, y, largura, altura: o trecho da entrega


def mark(ink: str, accent: str) -> str:
    x, y, w, h = ARM
    return f'<path d="{STEM}" fill="{ink}"/><rect x="{x}" y="{y}" width="{w}" height="{h}" fill="{accent}"/>'


def svg(body: str, size: int = 64, title: str = "devrafaelsoares") -> str:
    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" width="{size}" height="{size}" viewBox="0 0 64 64" '
        f'role="img" aria-label="{title}"><title>{title}</title>{body}</svg>\n'
    )


def tile(bg: str, ink: str, accent: str, radius: float = 4) -> str:
    return svg(f'<rect width="64" height="64" rx="{radius}" fill="{bg}"/>{mark(ink, accent)}')


def circle(bg: str, ink: str, accent: str) -> str:
    return svg(f'<circle cx="32" cy="32" r="32" fill="{bg}"/>{mark(ink, accent)}')


def png(src: Path, dest: Path, width: int) -> None:
    subprocess.run(["rsvg-convert", "-w", str(width), "-o", str(dest), str(src)], check=True)


def main() -> None:
    BRAND.mkdir(parents=True, exist_ok=True)
    files = {
        BRAND / "rota.svg": svg(mark(TEXT_PRIMARY, ACCENT_HOVER)),
        BRAND / "rota-mono.svg": svg(mark(TEXT_PRIMARY, TEXT_PRIMARY)),
        BRAND / "rota-avatar.svg": svg(f'<rect width="64" height="64" fill="{BG_SECONDARY}"/>'
                                       + mark(TEXT_PRIMARY, ACCENT_HOVER)),
        BRAND / "rota-avatar-accent.svg": svg(f'<rect width="64" height="64" fill="{ACCENT}"/>'
                                              + mark(TEXT_PRIMARY, BG_PRIMARY)),
        PUBLIC / "favicon.svg": tile(BG_TERTIARY, TEXT_PRIMARY, ACCENT_HOVER),
    }
    for path, content in files.items():
        path.write_text(content)

    png(BRAND / "rota-avatar.svg", BRAND / "rota-avatar-460.png", 460)
    png(BRAND / "rota-avatar-accent.svg", BRAND / "rota-avatar-accent-460.png", 460)
    png(PUBLIC / "favicon.svg", PUBLIC / "apple-touch-icon.png", 180)
    tmp = [PUBLIC / f"_fav{s}.png" for s in (16, 32, 48)]
    for s, p in zip((16, 32, 48), tmp):
        png(PUBLIC / "favicon.svg", p, s)
    subprocess.run(["magick", *map(str, tmp), str(PUBLIC / "favicon.ico")], check=True)
    for p in tmp:
        p.unlink()
    print("ok")


if __name__ == "__main__":
    main()
