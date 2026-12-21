#!/usr/bin/env python3
"""
Oil-Painted GitHub Profile README Asset Generator.

Generates a cohesive gallery-grade hero banner and clickable live repository
cards dynamically synced to ALL of your pinned GitHub repositories (1 to 6),
using the exact same `assets2/` impasto textures and serif font as
`generate_contrib.py`:
    - assets2/readme-hero.png        (1200x360)
    - assets2/card-01.png .. card-0N (580x170 each, matching pinned repos)
    - Automatically updates the pinned cards table in README.md with live URLs.

Strictly isolated to `assets2/` (plus the marked card block in README.md).
Never touches `assets/`.

Usage:
    python generate_readme_assets.py          # Live fetch of pinned repos via GraphQL
    python generate_readme_assets.py --demo   # Realistic local sample render
"""

from __future__ import annotations

import argparse
import hashlib
import math
import os
import random
import sys
from pathlib import Path
from typing import Dict, List, Optional, Sequence, Tuple

from PIL import Image, ImageDraw, ImageEnhance, ImageFilter, ImageFont

# ---------------------------------------------------------------------------
# CONFIGURATION BLOCK — EDIT YOUR 4 FEATURED REPOS & HEADER COPY HERE
# ---------------------------------------------------------------------------
ROOT_DIR = Path(__file__).resolve().parent
ASSETS_DIR = ROOT_DIR / "assets2"
README_PATH = ROOT_DIR / "README.md"

DEFAULT_USERNAME = "Benhaddoucheyassir"
HERO_TITLE = "Yassir Benhaddouche"
HERO_SUBTITLE = "Software Engineering & AI  \u00b7  INSA Centre Val de Loire  \u00b7  Bourges, FR"

# Maximum pinned repos GitHub supports on a profile is 6.
# If your profile currently has 0 pinned repos, the script automatically falls
# back to your top 4 most-recently-pushed non-fork public repositories.
MAX_PINNED_REPOS = 6
FALLBACK_REPO_COUNT = 4

README_START_MARKER = "<!-- PINNED_CARDS:START -->"
README_END_MARKER = "<!-- PINNED_CARDS:END -->"

DEMO_REPOS: List[Dict[str, object]] = [
    {
        "name": "DXC-TechHub",
        "description": "Centralized engineering showcase and technical knowledge hub indexing prototypes, architectures, and team deliverables.",
        "language": "TypeScript",
        "stars": 14,
        "forks": 3,
        "url": f"https://github.com/{DEFAULT_USERNAME}/DXC-TechHub",
    },
    {
        "name": "mcp-agent-tooling",
        "description": "Model Context Protocol server and deterministic tool-execution harness for structured AI agent workflows.",
        "language": "Python",
        "stars": 19,
        "forks": 4,
        "url": f"https://github.com/{DEFAULT_USERNAME}/mcp-agent-tooling",
    },
    {
        "name": "rag-clinical-indexer",
        "description": "Document chunking, hybrid pgvector retrieval, and inline citation grounding pipeline with evaluation suite.",
        "language": "Python",
        "stars": 11,
        "forks": 2,
        "url": f"https://github.com/{DEFAULT_USERNAME}/rag-clinical-indexer",
    },
    {
        "name": "specimen-001-portfolio",
        "description": "Deadpan forensic X-ray portfolio microsite with pixel-locked lens scanner, Web Audio synth, and CLI drawer.",
        "language": "JavaScript",
        "stars": 9,
        "forks": 1,
        "url": f"https://github.com/{DEFAULT_USERNAME}",
    },
]

# Output dimensions
HERO_SIZE = (1200, 360)
CARD_SIZE = (580, 170)

# Earthy oil-paint tones for language dabs (muted, painterly, never neon)
EARTHY_TONES: Dict[str, Tuple[int, int, int]] = {
    "terracotta": (189, 107, 73),
    "slate_blue": (87, 114, 134),
    "ochre": (182, 141, 70),
    "sage": (104, 138, 97),
}

LANGUAGE_TONE_MAP: Dict[str, str] = {
    "typescript": "slate_blue",
    "go": "slate_blue",
    "c": "slate_blue",
    "c++": "slate_blue",
    "java": "slate_blue",
    "kotlin": "slate_blue",
    "python": "ochre",
    "jupyter notebook": "ochre",
    "sql": "ochre",
    "javascript": "terracotta",
    "html": "terracotta",
    "rust": "terracotta",
    "ruby": "terracotta",
    "swift": "terracotta",
    "css": "sage",
    "scss": "sage",
    "shell": "sage",
    "vue": "sage",
    "dockerfile": "sage",
}

INK_DARK = (36, 33, 29, 240)
INK_BODY = (74, 68, 59, 224)
INK_MUTED = (110, 102, 90, 208)
BORDER_CHARCOAL = (44, 41, 36, 238)
HAIRLINE_COLOR = (168, 158, 142, 175)

ROMAN_NUMERALS = ["I", "II", "III", "IV", "V", "VI"]
GITHUB_GRAPHQL_URL = "https://api.github.com/graphql"


# ---------------------------------------------------------------------------
# GITHUB API DATA FETCHING (DYNAMICALLY FETCHES ALL PINNED REPOSITORIES)
# ---------------------------------------------------------------------------
def fetch_pinned_repos(username: str, token: str) -> List[Dict[str, object]]:
    """
    Fetch all pinned repositories (up to 6, in exact GitHub profile order) via
    GitHub's GraphQL API. If the profile has no pinned repos, falls back to the
    most-recently-pushed non-fork public repositories.
    """
    import requests

    query = """
    query($login: String!, $maxPinned: Int!, $fallbackCount: Int!) {
      user(login: $login) {
        pinnedItems(first: $maxPinned, types: REPOSITORY) {
          nodes {
            ... on Repository {
              name
              description
              url
              stargazerCount
              forkCount
              primaryLanguage { name }
            }
          }
        }
        repositories(
          first: $fallbackCount
          ownerAffiliations: OWNER
          isFork: false
          privacy: PUBLIC
          orderBy: { field: PUSHED_AT, direction: DESC }
        ) {
          nodes {
            name
            description
            url
            stargazerCount
            forkCount
            primaryLanguage { name }
          }
        }
      }
    }
    """

    headers = {
        "Authorization": f"Bearer {token}",
        "Content-Type": "application/json",
        "User-Agent": "oil-readme-asset-generator",
    }

    resp = requests.post(
        GITHUB_GRAPHQL_URL,
        json={
            "query": query,
            "variables": {
                "login": username,
                "maxPinned": MAX_PINNED_REPOS,
                "fallbackCount": FALLBACK_REPO_COUNT,
            },
        },
        headers=headers,
        timeout=30,
    )
    if resp.status_code != 200:
        raise RuntimeError(f"GitHub GraphQL API HTTP {resp.status_code}: {resp.text[:300]}")

    payload = resp.json()
    if "errors" in payload:
        raise RuntimeError(f"GitHub GraphQL errors: {payload['errors']}")

    user_data = (payload.get("data") or {}).get("user")
    if not user_data:
        raise RuntimeError(f"GitHub user '{username}' not found in GraphQL response.")

    def normalize(node: Optional[dict]) -> Optional[Dict[str, object]]:
        if not node or not node.get("name"):
            return None
        lang = (node.get("primaryLanguage") or {}).get("name") or "Code"
        desc = (node.get("description") or "").strip()
        if not desc:
            desc = "Archived software repository maintained by Yassir Benhaddouche."
        return {
            "name": node["name"],
            "description": desc,
            "language": lang,
            "stars": int(node.get("stargazerCount") or 0),
            "forks": int(node.get("forkCount") or 0),
            "url": node.get("url") or f"https://github.com/{username}/{node['name']}",
        }

    pinned_nodes = (user_data.get("pinnedItems") or {}).get("nodes") or []
    pinned = [rec for rec in (normalize(n) for n in pinned_nodes) if rec is not None]
    if pinned:
        print(f"[live] Found {len(pinned)} pinned repositories for @{username}.")
        return pinned

    print(f"[live] No pinned repositories found for @{username}; using latest public repos.")
    recent_nodes = (user_data.get("repositories") or {}).get("nodes") or []
    recent = [rec for rec in (normalize(n) for n in recent_nodes) if rec is not None]
    return recent if recent else list(DEMO_REPOS)


# ---------------------------------------------------------------------------
# ASSET & FONT DISCOVERY (STRICTLY INSIDE assets2/)
# ---------------------------------------------------------------------------
def find_first(directory: Path, stems: Sequence[str], exts: Sequence[str]) -> Optional[Path]:
    for stem in stems:
        for ext in exts:
            p = directory / f"{stem}{ext}"
            if p.exists():
                return p
    return None


def discover_assets(assets_dir: Path) -> Tuple[Path, Path, Optional[Path], Optional[Path]]:
    img_exts = (".png", ".jpeg", ".jpg", ".webp")
    canvas_path = find_first(assets_dir, ("canvas-bg", "canvas", "background"), img_exts)
    if not canvas_path:
        raise FileNotFoundError(f"Blank impasto canvas not found in {assets_dir}")

    dab_path = find_first(assets_dir, ("paint-dab", "dab", "brush-dab"), (".png", ".webp"))
    if not dab_path:
        raise FileNotFoundError(f"Paint dab mask not found in {assets_dir}")

    # Optional Van Gogh / painted header strip along top edge of readme-hero.png
    header_strip = find_first(
        assets_dir,
        ("vangogh-strip", "van-gogh-strip", "vangogh-header", "header-strip", "hero-strip", "vangogh"),
        img_exts,
    )

    # Prefer assets2/font-serif.ttf, then any other .ttf/.otf in assets2/
    local_font = find_first(assets_dir, ("font-serif", "serif"), (".ttf", ".otf"))
    if local_font is None:
        any_fonts = sorted(
            p for p in assets_dir.iterdir() if p.is_file() and p.suffix.lower() in (".ttf", ".otf")
        )
        local_font = any_fonts[0] if any_fonts else None

    return canvas_path, dab_path, header_strip, local_font


def load_serif_font(local_font: Optional[Path], size: int, italic: bool = False) -> Tuple[ImageFont.FreeTypeFont, str]:
    candidates: List[Path] = []
    if local_font is not None and not italic:
        candidates.append(local_font)

    if italic:
        candidates.extend(
            [
                Path(r"C:\Windows\Fonts\georgiai.ttf"),
                Path(r"C:\Windows\Fonts\timesi.ttf"),
                Path("/usr/share/fonts/truetype/liberation/LiberationSerif-Italic.ttf"),
                Path("/usr/share/fonts/truetype/liberation2/LiberationSerif-Italic.ttf"),
                Path("/usr/share/fonts/truetype/dejavu/DejaVuSerif-Italic.ttf"),
                Path("/System/Library/Fonts/Supplemental/Georgia Italic.ttf"),
            ]
        )

    if local_font is not None:
        candidates.append(local_font)

    candidates.extend(
        [
            Path(r"C:\Windows\Fonts\georgia.ttf"),
            Path(r"C:\Windows\Fonts\times.ttf"),
            Path("/usr/share/fonts/truetype/liberation/LiberationSerif-Regular.ttf"),
            Path("/usr/share/fonts/truetype/liberation2/LiberationSerif-Regular.ttf"),
            Path("/usr/share/fonts/truetype/dejavu/DejaVuSerif.ttf"),
            Path("/usr/share/fonts/truetype/freefont/FreeSerif.ttf"),
            Path("/usr/share/fonts/truetype/noto/NotoSerif-Regular.ttf"),
            Path("/System/Library/Fonts/Supplemental/Georgia.ttf"),
        ]
    )

    for font_path in candidates:
        if font_path.exists():
            try:
                return ImageFont.truetype(str(font_path), size=size), str(font_path)
            except OSError:
                continue

    return ImageFont.load_default(), "Pillow built-in fallback"


# ---------------------------------------------------------------------------
# PAINTERLY TEXTURE, VIGNETTE, DAB & VECTOR-CRISP INK GLYPH HELPERS
# ---------------------------------------------------------------------------
def extract_impasto_interior(canvas_path: Path) -> Image.Image:
    """Crop away the dark perimeter border of canvas-bg so we have clean cream impasto."""
    raw = Image.open(canvas_path).convert("RGBA")
    w, h = raw.size
    # canvas-bg.jpeg (1840x520) has a ~14px hand-painted charcoal border around the edges
    pad_x = max(18, int(round(w * 0.014)))
    pad_y = max(18, int(round(h * 0.042)))
    return raw.crop((pad_x, pad_y, w - pad_x, h - pad_y))


def prepare_dab_source(dab_path: Path) -> Tuple[Image.Image, float]:
    dab = Image.open(dab_path).convert("RGBA")
    alpha = dab.getchannel("A")
    bbox = alpha.getbbox()
    if bbox:
        pad = max(4, int((bbox[2] - bbox[0]) * 0.015))
        dab = dab.crop(
            (
                max(0, bbox[0] - pad),
                max(0, bbox[1] - pad),
                min(dab.width, bbox[2] + pad),
                min(dab.height, bbox[3] + pad),
            )
        )
    gray = dab.convert("L")
    samples = [g for g, a in zip(gray.tobytes()[::17], dab.getchannel("A").tobytes()[::17]) if a > 180]
    median_l = float(sorted(samples)[len(samples) // 2]) if samples else 127.0
    return dab, median_l


def tint_paint_dab(
    dab_rgba: Image.Image,
    median_l: float,
    size: int,
    rgb: Tuple[int, int, int],
    rng: random.Random,
) -> Image.Image:
    work = dab_rgba
    rot_k = rng.randint(0, 3)
    if rot_k == 1:
        work = work.transpose(Image.Transpose.ROTATE_90)
    elif rot_k == 2:
        work = work.transpose(Image.Transpose.ROTATE_180)
    elif rot_k == 3:
        work = work.transpose(Image.Transpose.ROTATE_270)
    if rng.random() < 0.5:
        work = work.transpose(Image.Transpose.FLIP_LEFT_RIGHT)

    work = work.resize((size, size), Image.Resampling.LANCZOS)
    work = work.rotate(rng.uniform(-4.0, 4.0), resample=Image.Resampling.BICUBIC, expand=False)

    alpha = work.getchannel("A")
    lum = work.convert("L")
    inv_med = 1.0 / max(1.0, median_l)
    relief = 0.86

    def lut_for(val: int, spec: float) -> List[int]:
        out = []
        for lv in range(256):
            delta = (lv - median_l) * inv_med
            v = int(round(val * (1.0 + delta * relief) + max(0.0, (lv - (median_l + 12.0)) / 120.0) * spec))
            out.append(max(0, min(255, v)))
        return out

    return Image.merge(
        "RGBA",
        (
            lum.point(lut_for(rgb[0], 10.0)),
            lum.point(lut_for(rgb[1], 9.5)),
            lum.point(lut_for(rgb[2], 8.5)),
            alpha,
        ),
    )


def apply_painterly_vignette(img: Image.Image, edge_width: int = 34, max_alpha: int = 44) -> Image.Image:
    """Apply a warm, subtle oil-vignette along the perimeter of a canvas panel."""
    w, h = img.size
    mask = Image.new("L", (w, h), 0)
    draw = ImageDraw.Draw(mask)
    for i in range(edge_width):
        t = 1.0 - (i / float(edge_width))
        a = int(round((t ** 2.1) * max_alpha))
        if a > 0:
            draw.rectangle([i, i, w - 1 - i, h - 1 - i], outline=a, width=1)
    vignette = Image.new("RGBA", (w, h), (58, 49, 38, 0))
    vignette.putalpha(mask)
    return Image.alpha_composite(img, vignette)


def draw_organic_charcoal_border(
    img: Image.Image,
    thickness: int = 3,
    seed: int = 7,
    open_bottom: bool = False,
) -> Image.Image:
    """Draw a crisp dark-charcoal border with subtle hand-inked dry-brush texture."""
    w, h = img.size
    overlay = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    draw = ImageDraw.Draw(overlay)
    rng = random.Random(seed)

    # Primary charcoal frame
    if open_bottom:
        draw.rectangle([0, 0, w - 1, thickness - 1], fill=BORDER_CHARCOAL)
        draw.rectangle([0, 0, thickness - 1, h - 1], fill=BORDER_CHARCOAL)
        draw.rectangle([w - thickness, 0, w - 1, h - 1], fill=BORDER_CHARCOAL)
    else:
        for t in range(thickness):
            draw.rectangle([t, t, w - 1 - t, h - 1 - t], outline=BORDER_CHARCOAL, width=1)

    # Subtle dry-brush stipple just inside the border edge so it matches canvas-bg.jpeg
    stipple_color = (56, 51, 44, 68)
    for x in range(thickness, w - thickness, 3):
        if rng.random() < 0.42:
            draw.point((x, thickness), fill=stipple_color)
        if not open_bottom and rng.random() < 0.42:
            draw.point((x, h - 1 - thickness), fill=stipple_color)
    for y in range(thickness, h - thickness, 3):
        if rng.random() < 0.42:
            draw.point((thickness, y), fill=stipple_color)
        if rng.random() < 0.42:
            draw.point((w - 1 - thickness, y), fill=stipple_color)

    return Image.alpha_composite(img, overlay)


def draw_ink_star(layer: Image.Image, cx: int, cy: int, radius: float, color: Tuple[int, int, int, int]) -> None:
    """Draw a supersampled 5-point hand-inked star icon (never relies on missing Unicode glyphs)."""
    scale = 4
    box = int(math.ceil(radius * 2.6))
    hi = Image.new("RGBA", (box * scale, box * scale), (0, 0, 0, 0))
    d = ImageDraw.Draw(hi)
    hc = (box * scale) / 2.0
    r_out = radius * scale
    r_in = r_out * 0.44
    pts = []
    for k in range(10):
        ang = -math.pi / 2.0 + k * (math.pi / 5.0)
        r = r_out if k % 2 == 0 else r_in
        pts.append((hc + math.cos(ang) * r, hc + math.sin(ang) * r))
    d.polygon(pts, fill=color)
    icon = hi.resize((box, box), Image.Resampling.LANCZOS)
    layer.alpha_composite(icon, dest=(cx - box // 2, cy - box // 2))


def draw_ink_fork(layer: Image.Image, cx: int, cy: int, size: int, color: Tuple[int, int, int, int]) -> None:
    """Draw a crisp supersampled minimalist git-fork glyph."""
    scale = 4
    w = size * scale
    h = size * scale
    hi = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    d = ImageDraw.Draw(hi)
    lw = max(4, int(scale * 1.15))

    x_left = int(w * 0.28)
    x_right = int(w * 0.72)
    y_top = int(h * 0.22)
    y_mid = int(h * 0.54)
    y_bot = int(h * 0.80)
    r_dot = int(scale * 1.45)

    # Stem + branch
    d.line([(x_left, y_top), (x_left, y_bot)], fill=color, width=lw)
    d.line([(x_right, y_top), (x_right, y_mid)], fill=color, width=lw)
    d.line([(x_right, y_mid), (x_left, y_mid)], fill=color, width=lw)

    # Three clean node dots
    for nx, ny in [(x_left, y_top), (x_right, y_top), (x_left, y_bot)]:
        d.ellipse([nx - r_dot, ny - r_dot, nx + r_dot, ny + r_dot], fill=color)

    icon = hi.resize((size, size), Image.Resampling.LANCZOS)
    layer.alpha_composite(icon, dest=(cx - size // 2, cy - size // 2))


def wrap_text(draw: ImageDraw.ImageDraw, text: str, font: ImageFont.FreeTypeFont, max_width: int, max_lines: int = 2) -> List[str]:
    """Word-wrap text cleanly to at most `max_lines`, adding an ellipsis if truncated."""
    words = text.split()
    if not words:
        return []

    lines: List[str] = []
    current = words[0]

    for word in words[1:]:
        candidate = f"{current} {word}"
        bbox = draw.textbbox((0, 0), candidate, font=font)
        if (bbox[2] - bbox[0]) <= max_width:
            current = candidate
        else:
            lines.append(current)
            current = word
            if len(lines) == max_lines:
                break

    if len(lines) < max_lines:
        lines.append(current)
    else:
        # We stopped early; append ellipsis cleanly to the final line
        last = lines[-1]
        while last:
            cand = last.rstrip(" ,.;:-") + "\u2026"
            bbox = draw.textbbox((0, 0), cand, font=font)
            if (bbox[2] - bbox[0]) <= max_width:
                lines[-1] = cand
                break
            last = " ".join(last.split()[:-1]) if " " in last else last[:-1]

    return lines[:max_lines]


def language_to_rgb(language: str) -> Tuple[int, int, int]:
    key = LANGUAGE_TONE_MAP.get(language.strip().lower())
    if key:
        return EARTHY_TONES[key]
    palette_keys = list(EARTHY_TONES.keys())
    idx = int(hashlib.md5(language.lower().encode("utf-8")).hexdigest(), 16) % len(palette_keys)
    return EARTHY_TONES[palette_keys[idx]]


# ---------------------------------------------------------------------------
# 1. RENDER README HERO BANNER (assets2/readme-hero.png — 1200x360)
# ---------------------------------------------------------------------------
def render_hero(
    interior: Image.Image,
    dab_source: Image.Image,
    median_l: float,
    header_strip_path: Optional[Path],
    local_font: Optional[Path],
    output_path: Path,
) -> str:
    w, h = HERO_SIZE

    # Sample the full width of the cream impasto interior at natural ridge proportions
    iw, ih = interior.size
    crop_h = min(ih, int(round(iw * (h / float(w)))))
    y0 = max(0, (ih - crop_h) // 2)
    base = interior.crop((0, y0, iw, y0 + crop_h)).resize((w, h), Image.Resampling.LANCZOS)

    # Optional Van Gogh / painted impasto header strip blended organically along top edge
    if header_strip_path is not None and header_strip_path.exists():
        strip = Image.open(header_strip_path).convert("RGBA")
        strip_h = 96
        strip = strip.resize((w, strip_h), Image.Resampling.LANCZOS)
        # Soft vertical fade into the cream impasto canvas
        fade = Image.new("L", (w, strip_h), 255)
        fdraw = ImageDraw.Draw(fade)
        for y in range(strip_h):
            if y > strip_h * 0.42:
                t = (y - strip_h * 0.42) / (strip_h * 0.58)
                a = int(round((1.0 - t ** 1.4) * 240))
                fdraw.line([(0, y), (w, y)], fill=max(0, a))
        strip.putalpha(fade)
        base.alpha_composite(strip, dest=(0, 0))

    base = apply_painterly_vignette(base, edge_width=38, max_alpha=46)

    # Typography & miniature painted pigment accents
    layer = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    draw = ImageDraw.Draw(layer)

    title_font, font_used = load_serif_font(local_font, 62)
    sub_font, _ = load_serif_font(local_font, 20)
    kicker_font, _ = load_serif_font(local_font, 13, italic=True)

    # Quiet top gallery plate label (shifted down slightly if Van Gogh strip is present)
    kicker_y = 104 if header_strip_path else 56
    kicker_text = "PORTFOLIO & ARCHIVE"
    kb = draw.textbbox((0, 0), kicker_text, font=kicker_font)
    draw.text(((w - (kb[2] - kb[0])) // 2, kicker_y), kicker_text, font=kicker_font, fill=INK_MUTED)

    # Classical serif display headline
    tb = draw.textbbox((0, 0), HERO_TITLE, font=title_font)
    tw, th = tb[2] - tb[0], tb[3] - tb[1]
    title_y = kicker_y + 30
    draw.text(((w - tw) // 2, title_y), HERO_TITLE, font=title_font, fill=INK_DARK)

    # Restraint divider: fine hairline rule punctuated by 4 tiny oil-paint dabs (terracotta/slate/ochre/sage)
    div_y = title_y + th + 36
    rule_half = 230
    cx = w // 2
    draw.line([(cx - rule_half, div_y), (cx - 56, div_y)], fill=HAIRLINE_COLOR, width=1)
    draw.line([(cx + 56, div_y), (cx + rule_half, div_y)], fill=HAIRLINE_COLOR, width=1)

    swatch_colors = [
        EARTHY_TONES["terracotta"],
        EARTHY_TONES["slate_blue"],
        EARTHY_TONES["ochre"],
        EARTHY_TONES["sage"],
    ]
    dab_sz = 13
    dab_gap = 10
    total_dabs_w = 4 * dab_sz + 3 * dab_gap
    start_dx = cx - total_dabs_w // 2
    for idx, rgb in enumerate(swatch_colors):
        d_rng = random.Random(420 + idx)
        dab = tint_paint_dab(dab_source, median_l, dab_sz, rgb, d_rng)
        layer.alpha_composite(dab, dest=(start_dx + idx * (dab_sz + dab_gap), div_y - dab_sz // 2))

    # Quiet subtitle directly below divider
    sb = draw.textbbox((0, 0), HERO_SUBTITLE, font=sub_font)
    sw = sb[2] - sb[0]
    sub_y = div_y + 26
    draw.text(((w - sw) // 2, sub_y), HERO_SUBTITLE, font=sub_font, fill=INK_BODY)

    # Crisp hairline bottom rule (flush inside margins so it transitions cleanly into the 2x2 cards)
    draw.line([(28, h - 18), (w - 28, h - 18)], fill=(66, 61, 53, 190), width=1)

    final = Image.alpha_composite(base, layer)
    final = draw_organic_charcoal_border(final, thickness=4, seed=101, open_bottom=False)
    final.convert("RGB").save(output_path, format="PNG", optimize=True)
    return font_used


# ---------------------------------------------------------------------------
# 2. RENDER 4 CLICKABLE OIL-PAINTED REPO CARDS (assets2/card-01..04.png — 580x170)
# ---------------------------------------------------------------------------
def render_repo_card(
    interior: Image.Image,
    dab_source: Image.Image,
    median_l: float,
    local_font: Optional[Path],
    repo: Dict[str, object],
    index: int,
    output_path: Path,
) -> None:
    w, h = CARD_SIZE
    iw, ih = interior.size

    # Crop a distinct region/offset of the impasto canvas for each card (up to 6 pinned repos)
    crop_offsets = [
        (0.04, 0.06, False),
        (0.48, 0.10, True),
        (0.18, 0.44, True),
        (0.56, 0.42, False),
        (0.28, 0.14, False),
        (0.06, 0.46, True),
    ]
    ox, oy, flip_h = crop_offsets[index % len(crop_offsets)]
    crop_w = min(iw, int(round(w * 1.15)))
    crop_h = min(ih, int(round(h * 1.15)))
    x0 = min(iw - crop_w, int(round(iw * ox)))
    y0 = min(ih - crop_h, int(round(ih * oy)))

    card_bg = interior.crop((x0, y0, x0 + crop_w, y0 + crop_h)).resize((w, h), Image.Resampling.LANCZOS)
    if flip_h:
        card_bg = card_bg.transpose(Image.Transpose.FLIP_LEFT_RIGHT)

    # Very subtle per-card warmth nuance so the 2x2 spread feels organically painted
    card_bg = ImageEnhance.Brightness(card_bg).enhance(0.992 + (index % 2) * 0.014)
    card_bg = apply_painterly_vignette(card_bg, edge_width=22, max_alpha=34)

    layer = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    draw = ImageDraw.Draw(layer)

    name_font, _ = load_serif_font(local_font, 23)
    desc_font, _ = load_serif_font(local_font, 14)
    meta_font, _ = load_serif_font(local_font, 13)
    num_font, _ = load_serif_font(local_font, 13, italic=True)

    pad_x = 26
    pad_top = 20

    # Top row: repository title + quiet Roman numeral plate index
    repo_name = str(repo["name"])
    draw.text((pad_x, pad_top), repo_name, font=name_font, fill=INK_DARK)

    numeral = ROMAN_NUMERALS[index % len(ROMAN_NUMERALS)]
    nb = draw.textbbox((0, 0), numeral, font=num_font)
    draw.text((w - pad_x - (nb[2] - nb[0]), pad_top + 6), numeral, font=num_font, fill=INK_MUTED)

    # Description (1-2 clean wrapped lines)
    desc_lines = wrap_text(draw, str(repo["description"]), desc_font, max_width=w - pad_x * 2, max_lines=2)
    desc_y = pad_top + 38
    for li, line in enumerate(desc_lines):
        draw.text((pad_x, desc_y + li * 21), line, font=desc_font, fill=INK_BODY)

    # Hairline rule above bottom metadata bar
    rule_y = h - 46
    draw.line([(pad_x, rule_y), (w - pad_x, rule_y)], fill=HAIRLINE_COLOR, width=1)

    # Bottom-left: oil-painted language dab (using paint-dab.png tinted to muted earthy shade)
    lang = str(repo["language"])
    dab_rgb = language_to_rgb(lang)
    dab_rng = random.Random(700 + index * 37)
    dab_size = 16
    dab = tint_paint_dab(dab_source, median_l, dab_size, dab_rgb, dab_rng)

    # Soft impasto contact shadow under the language dab
    sh_alpha = dab.getchannel("A").point(lambda a: int(a * 0.20)).filter(ImageFilter.GaussianBlur(radius=0.7))
    shadow = Image.new("RGBA", dab.size, (36, 30, 22, 0))
    shadow.putalpha(sh_alpha)

    meta_center_y = h - 24
    layer.alpha_composite(shadow, dest=(pad_x + 1, meta_center_y - dab_size // 2 + 2))
    layer.alpha_composite(dab, dest=(pad_x, meta_center_y - dab_size // 2))

    lb = draw.textbbox((0, 0), lang, font=meta_font)
    lh = lb[3] - lb[1]
    draw.text((pad_x + dab_size + 9, meta_center_y - lh // 2 - lb[1]), lang, font=meta_font, fill=INK_DARK)

    # Bottom-right: crisp hand-inked star & fork counts
    stars_str = f"{int(repo['stars']):,}"
    forks_str = f"{int(repo['forks']):,}"

    fb = draw.textbbox((0, 0), forks_str, font=meta_font)
    fw, fh = fb[2] - fb[0], fb[3] - fb[1]
    sb = draw.textbbox((0, 0), stars_str, font=meta_font)
    sw, sh = sb[2] - sb[0], sb[3] - sb[1]

    # Right-align forks then stars
    fork_text_x = w - pad_x - fw
    draw.text((fork_text_x, meta_center_y - fh // 2 - fb[1]), forks_str, font=meta_font, fill=INK_BODY)
    draw_ink_fork(layer, fork_text_x - 12, meta_center_y, size=14, color=INK_MUTED)

    star_text_x = fork_text_x - 38 - sw
    draw.text((star_text_x, meta_center_y - sh // 2 - sb[1]), stars_str, font=meta_font, fill=INK_BODY)
    draw_ink_star(layer, star_text_x - 12, meta_center_y, radius=6.2, color=INK_MUTED)

    final = Image.alpha_composite(card_bg, layer)
    final = draw_organic_charcoal_border(final, thickness=3, seed=210 + index * 19, open_bottom=False)
    final.convert("RGB").save(output_path, format="PNG", optimize=True)


# ---------------------------------------------------------------------------
# 3. DYNAMICALLY SYNC README.md CARD TABLE TO MATCH LIVE PINNED REPOS
# ---------------------------------------------------------------------------
def html_escape(val: str) -> str:
    return (
        val.replace("&", "&amp;")
        .replace('"', "&quot;")
        .replace("<", "&lt;")
        .replace(">", "&gt;")
    )


def build_readme_cards_table(repos: Sequence[Dict[str, object]]) -> str:
    """Build a borderless 2-column HTML table matching the exact count of pinned repos."""
    lines = ['  <table border="0" cellspacing="0" cellpadding="6" width="100%">']

    for i in range(0, len(repos), 2):
        row_items = repos[i : i + 2]
        lines.append("    <tr>")
        if len(row_items) == 2:
            for offset, repo in enumerate(row_items):
                idx = i + offset + 1
                url = html_escape(str(repo["url"]))
                name = html_escape(str(repo["name"]))
                lines.append('      <td width="50%" align="center" valign="top">')
                lines.append(f'        <a href="{url}">')
                lines.append(f'          <img src="assets2/card-0{idx}.png" width="100%" alt="{name} repository card" />')
                lines.append("        </a>")
                lines.append("      </td>")
        else:
            # Odd final card (e.g. 1, 3, or 5 pinned repos) stays centered at matching 50% width
            idx = i + 1
            repo = row_items[0]
            url = html_escape(str(repo["url"]))
            name = html_escape(str(repo["name"]))
            lines.append('      <td colspan="2" align="center" valign="top">')
            lines.append(f'        <a href="{url}">')
            lines.append(f'          <img src="assets2/card-0{idx}.png" width="49%" alt="{name} repository card" />')
            lines.append("        </a>")
            lines.append("      </td>")
        lines.append("    </tr>")

    lines.append("  </table>")
    return "\n".join(lines)


def sync_readme_cards(readme_path: Path, repos: Sequence[Dict[str, object]]) -> bool:
    """Replace the marked pinned-cards table inside README.md with live pinned repo links."""
    if not readme_path.exists():
        return False

    content = readme_path.read_text(encoding="utf-8")
    start_idx = content.find(README_START_MARKER)
    end_idx = content.find(README_END_MARKER)
    if start_idx == -1 or end_idx == -1 or end_idx < start_idx:
        print("[warn] README.md markers not found; skipping automatic link sync.")
        return False

    table_html = build_readme_cards_table(repos)
    updated = (
        content[: start_idx + len(README_START_MARKER)]
        + "\n"
        + table_html
        + "\n  "
        + content[end_idx:]
    )

    if updated != content:
        readme_path.write_text(updated, encoding="utf-8")
        print(f"[done] Synced {len(repos)} pinned repo links in {readme_path.name}")
        return True
    return False


# ---------------------------------------------------------------------------
# CLI ENTRYPOINT
# ---------------------------------------------------------------------------
def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(
        description="Generate oil-painted README hero and dynamic pinned repository cards in assets2/."
    )
    parser.add_argument(
        "--demo",
        action="store_true",
        help="Render realistic local sample cards without requiring a GitHub token.",
    )
    parser.add_argument(
        "--username",
        default=os.environ.get("GH_USERNAME", DEFAULT_USERNAME),
        help=f"GitHub username (default: env GH_USERNAME or {DEFAULT_USERNAME}).",
    )
    parser.add_argument(
        "--no-readme",
        action="store_true",
        help="Do not update the pinned-cards HTML table in README.md.",
    )
    return parser.parse_args()


def main() -> int:
    args = parse_args()
    username = (args.username or DEFAULT_USERNAME).strip()

    canvas_path, dab_path, header_strip, local_font = discover_assets(ASSETS_DIR)
    interior = extract_impasto_interior(canvas_path)
    dab_source, median_l = prepare_dab_source(dab_path)

    # 1. Hero banner — preserve custom artwork (readme-hero.jpeg/.jpg/.webp) if present
    custom_hero = find_first(ASSETS_DIR, ("readme-hero",), (".jpeg", ".jpg", ".webp"))
    if custom_hero is not None:
        print(f"[keep] Custom hero artwork detected -> {custom_hero} (skipping auto-generated hero)")
    else:
        hero_out = ASSETS_DIR / "readme-hero.png"
        font_used = render_hero(interior, dab_source, median_l, header_strip, local_font, hero_out)
        print(f"[done] Saved hero banner -> {hero_out} (font: {font_used})")

    # 2. Fetch all pinned repositories dynamically (or demo set offline)
    if args.demo:
        print(f"[demo] Rendering {len(DEMO_REPOS)} sample repository cards for @{username}...")
        repos = DEMO_REPOS
    else:
        token = os.environ.get("GH_TOKEN") or os.environ.get("GITHUB_TOKEN")
        if not token:
            print(
                "Error: GH_TOKEN environment variable is required to fetch live pinned repositories.\n"
                "Tip: Run `python generate_readme_assets.py --demo` for local preview.",
                file=sys.stderr,
            )
            return 1
        print(f"[live] Fetching pinned repositories for @{username}...")
        repos = fetch_pinned_repos(username, token)

    # 3. Render one oil-painted card per pinned repository & prune stale card-0X.png files
    generated_names = set()
    for idx, repo in enumerate(repos[:MAX_PINNED_REPOS]):
        card_name = f"card-0{idx + 1}.png"
        card_out = ASSETS_DIR / card_name
        render_repo_card(interior, dab_source, median_l, local_font, repo, idx, card_out)
        generated_names.add(card_name)
        print(f"[done] Saved repo card 0{idx + 1} ({repo['name']}) -> {card_out}")

    for old_card in ASSETS_DIR.glob("card-*.png"):
        if old_card.name not in generated_names:
            old_card.unlink()
            print(f"[clean] Removed stale card -> {old_card}")

    # 4. Sync README.md links & grid rows to match the exact pinned repositories
    if not args.no_readme:
        sync_readme_cards(README_PATH, repos[:MAX_PINNED_REPOS])

    return 0


if __name__ == "__main__":
    raise SystemExit(main())
