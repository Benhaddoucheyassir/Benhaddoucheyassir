#!/usr/bin/env python3
"""
Oil-Painted Impasto GitHub Contribution Graph Generator.

Reads all source textures and optional serif fonts strictly from `assets2/`
(never touching `assets/`) and writes the rendered painting to:
    assets2/contrib-graph.png

Usage:
    python generate_contrib.py            # Live fetch via GitHub GraphQL API
    python generate_contrib.py --demo     # Realistic local sample render
"""

from __future__ import annotations

import argparse
import datetime as dt
import hashlib
import os
import random
import sys
from pathlib import Path
from typing import Dict, List, Optional, Sequence, Tuple

from PIL import Image, ImageChops, ImageDraw, ImageEnhance, ImageFilter, ImageFont

# ---------------------------------------------------------------------------
# PATHS & CONFIGURATION (strictly isolated to assets2/)
# ---------------------------------------------------------------------------
ROOT_DIR = Path(__file__).resolve().parent
ASSETS_DIR = ROOT_DIR / "assets2"
OUTPUT_PATH = ASSETS_DIR / "contrib-graph.png"

DEFAULT_USERNAME = "Benhaddoucheyassir"
GITHUB_GRAPHQL_URL = "https://api.github.com/graphql"

GRAPHQL_QUERY = """
query($login: String!) {
  user(login: $login) {
    contributionsCollection {
      contributionCalendar {
        totalContributions
        weeks {
          contributionDays {
            date
            contributionCount
            contributionLevel
          }
        }
      }
    }
  }
}
"""

# Earthy oil-paint impasto palette harmonized with the warm cream canvas (#E9E2D0)
# Level 0 is a subtle warm gesso/linen stone; Levels 1-4 progress from muted sage to deep pine green.
OIL_PALETTE: Dict[str, Tuple[int, int, int]] = {
    "NONE": (201, 192, 173),            # Warm dry-brushed linen stone
    "FIRST_QUARTILE": (160, 185, 143),  # Muted sage / celadon oil
    "SECOND_QUARTILE": (108, 148, 96),  # Olive moss / terre verte
    "THIRD_QUARTILE": (61, 109, 67),    # Deep botanical viridian
    "FOURTH_QUARTILE": (29, 67, 44),    # Rich Prussian pine green
}

LEVEL_ORDER = [
    "NONE",
    "FIRST_QUARTILE",
    "SECOND_QUARTILE",
    "THIRD_QUARTILE",
    "FOURTH_QUARTILE",
]

# Soft dark charcoal ink colors for serif labels (oil-on-linen feel)
INK_PRIMARY = (43, 40, 35, 232)
INK_SECONDARY = (68, 63, 55, 215)
INK_MUTED = (96, 89, 78, 195)

MONTH_ABBR = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
]


# ---------------------------------------------------------------------------
# DATA FETCHING (GITHUB GRAPHQL API + --demo FALLBACK)
# ---------------------------------------------------------------------------
def fetch_github_calendar(username: str, token: str) -> dict:
    """Fetch rolling last-365-days contribution calendar via GitHub GraphQL API."""
    import requests  # Imported lazily so --demo works even if only Pillow is installed

    headers = {
        "Authorization": f"Bearer {token}",
        "Content-Type": "application/json",
        "User-Agent": "oil-contrib-graph-generator",
    }
    payload = {
        "query": GRAPHQL_QUERY,
        "variables": {"login": username},
    }

    resp = requests.post(GITHUB_GRAPHQL_URL, json=payload, headers=headers, timeout=30)
    if resp.status_code != 200:
        raise RuntimeError(
            f"GitHub GraphQL API returned HTTP {resp.status_code}: {resp.text[:300]}"
        )

    data = resp.json()
    if "errors" in data:
        raise RuntimeError(f"GitHub GraphQL errors: {data['errors']}")

    user = (data.get("data") or {}).get("user")
    if not user:
        raise RuntimeError(f"GitHub user '{username}' not found in GraphQL response.")

    return user["contributionsCollection"]["contributionCalendar"]


def generate_demo_calendar() -> dict:
    """Generate a realistic 53-week rolling contribution calendar for local preview."""
    rng = random.Random(20260421)
    today = dt.date.today()

    # Align start date to the Sunday 52 weeks before the current week's Sunday
    days_since_sunday = (today.weekday() + 1) % 7
    current_sunday = today - dt.timedelta(days=days_since_sunday)
    start_sunday = current_sunday - dt.timedelta(weeks=52)

    weeks = []
    total = 0

    for w in range(53):
        # Create organic sprint waves across the year
        sprint_bias = 0.35 if (w % 9 in (2, 3, 4)) else 0.0
        quiet_week = w in (8, 19, 34, 46)
        days = []

        for d in range(7):
            day_date = start_sunday + dt.timedelta(days=w * 7 + d)
            if day_date > today:
                break

            is_weekend = d in (0, 6)
            base_prob = 0.24 if is_weekend else 0.68
            if quiet_week:
                base_prob *= 0.35
            prob = min(0.94, base_prob + sprint_bias)

            if rng.random() > prob:
                count = 0
                level = "NONE"
            else:
                roll = rng.random() + (0.14 if sprint_bias > 0 else 0.0)
                if roll < 0.44:
                    count = rng.randint(1, 3)
                    level = "FIRST_QUARTILE"
                elif roll < 0.72:
                    count = rng.randint(4, 7)
                    level = "SECOND_QUARTILE"
                elif roll < 0.90:
                    count = rng.randint(8, 13)
                    level = "THIRD_QUARTILE"
                else:
                    count = rng.randint(14, 24)
                    level = "FOURTH_QUARTILE"

            total += count
            days.append(
                {
                    "date": day_date.isoformat(),
                    "contributionCount": count,
                    "contributionLevel": level,
                }
            )

        if days:
            weeks.append({"contributionDays": days})

    return {"totalContributions": total, "weeks": weeks}


# ---------------------------------------------------------------------------
# ASSET DISCOVERY (STRICTLY INSIDE assets2/)
# ---------------------------------------------------------------------------
def find_first_matching(directory: Path, stems: Sequence[str], exts: Sequence[str]) -> Optional[Path]:
    for stem in stems:
        for ext in exts:
            candidate = directory / f"{stem}{ext}"
            if candidate.exists():
                return candidate
    return None


def discover_assets(assets_dir: Path) -> Tuple[Path, Path, List[Path], Optional[Path]]:
    if not assets_dir.exists():
        raise FileNotFoundError(f"Expected assets directory not found: {assets_dir}")

    img_exts = (".png", ".jpeg", ".jpg", ".webp")
    canvas_path = find_first_matching(assets_dir, ("canvas-bg", "canvas", "background"), img_exts)
    if not canvas_path:
        raise FileNotFoundError(
            f"Could not find blank impasto canvas (e.g. canvas-bg.png/.jpeg) inside {assets_dir}"
        )

    dab_path = find_first_matching(assets_dir, ("paint-dab", "dab", "brush-dab"), (".png", ".webp"))
    if not dab_path:
        raise FileNotFoundError(
            f"Could not find brushstroke dab mask (e.g. paint-dab.png) inside {assets_dir}"
        )

    # Optional 4 green oil-paint impasto texture strips (levels 1..4)
    # Match only explicitly named texture strips so README hero/card PNGs are never mistaken for strips
    strip_prefixes = ("strip", "texture", "green", "paint-level", "impasto-level")
    strip_candidates = sorted(
        p
        for p in assets_dir.iterdir()
        if p.is_file()
        and p.suffix.lower() in img_exts
        and p.stem.lower().startswith(strip_prefixes)
    )
    texture_strips = strip_candidates[:4] if len(strip_candidates) >= 4 else []

    # Optional serif font inside assets2/
    font_candidates = sorted(
        p for p in assets_dir.iterdir() if p.is_file() and p.suffix.lower() in (".ttf", ".otf")
    )
    local_font = font_candidates[0] if font_candidates else None

    return canvas_path, dab_path, texture_strips, local_font


def load_serif_font(local_font: Optional[Path], size: int) -> Tuple[ImageFont.FreeTypeFont, str]:
    """Load serif font from assets2/ first, then clean cross-platform serif fallbacks."""
    candidates: List[Path] = []
    if local_font is not None:
        candidates.append(local_font)

    # Curated serif fallbacks for Windows, Linux (GitHub Actions ubuntu-latest), and macOS
    system_fallbacks = [
        # Windows
        Path(r"C:\Windows\Fonts\georgia.ttf"),
        Path(r"C:\Windows\Fonts\times.ttf"),
        # Linux / Ubuntu GitHub Actions runners
        Path("/usr/share/fonts/truetype/liberation/LiberationSerif-Regular.ttf"),
        Path("/usr/share/fonts/truetype/liberation2/LiberationSerif-Regular.ttf"),
        Path("/usr/share/fonts/truetype/dejavu/DejaVuSerif.ttf"),
        Path("/usr/share/fonts/truetype/freefont/FreeSerif.ttf"),
        Path("/usr/share/fonts/truetype/noto/NotoSerif-Regular.ttf"),
        # macOS
        Path("/System/Library/Fonts/Supplemental/Georgia.ttf"),
        Path("/System/Library/Fonts/Supplemental/Times New Roman.ttf"),
    ]
    candidates.extend(system_fallbacks)

    for font_path in candidates:
        if font_path.exists():
            try:
                return ImageFont.truetype(str(font_path), size=size), str(font_path)
            except OSError:
                continue

    return ImageFont.load_default(), "Pillow built-in fallback"


# ---------------------------------------------------------------------------
# PAINTERLY IMPASTO DAB COMPOSITING
# ---------------------------------------------------------------------------
def prepare_dab_source(dab_path: Path) -> Tuple[Image.Image, float]:
    """
    Load paint-dab.png, crop tightly to its alpha bounding box (with tiny padding),
    and compute the median luminance inside opaque pixels so impasto relief is preserved.
    """
    dab = Image.open(dab_path).convert("RGBA")
    alpha = dab.getchannel("A")
    bbox = alpha.getbbox()
    if bbox:
        pad = max(4, int((bbox[2] - bbox[0]) * 0.015))
        crop_box = (
            max(0, bbox[0] - pad),
            max(0, bbox[1] - pad),
            min(dab.width, bbox[2] + pad),
            min(dab.height, bbox[3] + pad),
        )
        dab = dab.crop(crop_box)

    # Measure median luminance of opaque pixels to anchor impasto highlight/shadow relief
    gray = dab.convert("L")
    a_bytes = dab.getchannel("A").tobytes()
    g_bytes = gray.tobytes()
    samples = [g for g, a in zip(g_bytes[::17], a_bytes[::17]) if a > 180]
    median_l = float(sorted(samples)[len(samples) // 2]) if samples else 127.0
    return dab, median_l


def make_impasto_dab(
    dab_rgba: Image.Image,
    median_l: float,
    size: int,
    level: str,
    rng: random.Random,
    texture_strip: Optional[Image.Image] = None,
) -> Image.Image:
    """
    Build a single organically varied, oil-painted brushstroke square.
    - Applies random 90-degree orientation + mirror flip + subtle angle tilt.
    - Either masks a random crop from an impasto texture strip OR tints paint-dab.png
      while preserving real bristle/impasto highlights and shadows.
    """
    # 1. Orient the dab mask randomly (8 base symmetries so adjacent days never repeat)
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

    # Slight organic hand-painted size & tilt variation
    work_size = max(14, size + rng.choice([-1, 0, 0, 1]))
    work = work.resize((work_size, work_size), Image.Resampling.LANCZOS)

    angle = rng.uniform(-2.4, 2.4)
    work = work.rotate(angle, resample=Image.Resampling.BICUBIC, expand=False)

    alpha = work.getchannel("A")
    lum = work.convert("L")

    # 2. Produce pigment surface: either crop from green impasto strip or tint dab luminance
    if texture_strip is not None and level != "NONE":
        sw, sh = texture_strip.size
        crop_side = max(work_size * 2, min(sw, sh) // 2)
        crop_side = min(crop_side, sw, sh)
        x0 = rng.randint(0, max(0, sw - crop_side))
        y0 = rng.randint(0, max(0, sh - crop_side))
        patch = texture_strip.crop((x0, y0, x0 + crop_side, y0 + crop_side)).convert("RGB")
        if rng.random() < 0.5:
            patch = patch.transpose(Image.Transpose.FLIP_LEFT_RIGHT)
        if rng.random() < 0.5:
            patch = patch.transpose(Image.Transpose.FLIP_TOP_BOTTOM)
        patch = patch.resize((work_size, work_size), Image.Resampling.LANCZOS)
        patch = ImageEnhance.Brightness(patch).enhance(rng.uniform(0.95, 1.05))
        patch = ImageEnhance.Contrast(patch).enhance(rng.uniform(0.97, 1.06))
        painted = patch.convert("RGBA")
        painted.putalpha(alpha)
        return painted

    # Tint from earthy oil-paint palette while preserving authentic impasto bristle relief
    base_r, base_g, base_b = OIL_PALETTE.get(level, OIL_PALETTE["NONE"])

    # Subtle per-stroke pigment mix variation (like reloading a bristle brush off a palette)
    bright_var = rng.uniform(0.94, 1.06) if level != "NONE" else rng.uniform(0.98, 1.02)
    warm_shift = rng.randint(-4, 4) if level != "NONE" else rng.randint(-2, 2)
    tr = max(0, min(255, int(base_r * bright_var) + warm_shift))
    tg = max(0, min(255, int(base_g * bright_var)))
    tb = max(0, min(255, int(base_b * bright_var) - warm_shift // 2))

    relief_strength = 0.60 if level == "NONE" else 0.88
    inv_med = 1.0 / max(1.0, median_l)

    def build_lut(channel_val: int, spec_boost: float) -> List[int]:
        lut = []
        for lv in range(256):
            delta = (lv - median_l) * inv_med
            # Preserve oil brushstroke highlight/shadow relief without edge haloing
            factor = 1.0 + delta * relief_strength
            spec = max(0.0, (lv - (median_l + 12.0)) / 120.0) * spec_boost
            v = int(round(channel_val * factor + spec))
            lut.append(max(0, min(255, v)))
        return lut

    spec_amount = 10.0 if level != "NONE" else 4.0
    r_ch = lum.point(build_lut(tr, spec_amount))
    g_ch = lum.point(build_lut(tg, spec_amount * 0.96))
    b_ch = lum.point(build_lut(tb, spec_amount * 0.85))

    # Empty days sit lightly on the cream canvas like thin dry-brushed warm gesso
    if level == "NONE":
        alpha = alpha.point(lambda a: int(a * 0.84))

    painted = Image.merge("RGBA", (r_ch, g_ch, b_ch, alpha))
    return painted


def composite_dab_with_relief(
    target: Image.Image,
    dab_img: Image.Image,
    x: int,
    y: int,
    level: str,
) -> None:
    """Paste an oil-paint dab with a subtle warm-umber contact shadow for impasto thickness."""
    alpha = dab_img.getchannel("A")
    shadow_strength = 0.09 if level == "NONE" else 0.22
    shadow_alpha = alpha.point(lambda a: int(a * shadow_strength))
    shadow_alpha = shadow_alpha.filter(ImageFilter.GaussianBlur(radius=0.8))

    shadow = Image.new("RGBA", dab_img.size, (34, 29, 22, 0))
    shadow.putalpha(shadow_alpha)

    target.alpha_composite(shadow, dest=(x + 1, y + 2))
    target.alpha_composite(dab_img, dest=(x, y))


# ---------------------------------------------------------------------------
# MAIN RENDER PIPELINE
# ---------------------------------------------------------------------------
def render_contribution_painting(
    calendar: dict,
    username: str,
    assets_dir: Path = ASSETS_DIR,
    output_path: Path = OUTPUT_PATH,
) -> Tuple[Path, str, int]:
    canvas_path, dab_path, texture_strips, local_font = discover_assets(assets_dir)

    canvas = Image.open(canvas_path).convert("RGBA")
    cw, ch = canvas.size

    dab_source, median_l = prepare_dab_source(dab_path)
    loaded_strips: List[Image.Image] = [Image.open(p).convert("RGB") for p in texture_strips]

    weeks = calendar.get("weeks", [])
    total_contributions = int(calendar.get("totalContributions", 0))
    num_weeks = max(1, len(weeks))

    # Proportional layout calibrated to 1840x520 (scales cleanly if canvas size changes)
    sx = cw / 1840.0
    sy = ch / 520.0
    scale = min(sx, sy)

    left_margin = int(round(126 * sx))
    right_margin = int(round(70 * sx))
    usable_w = cw - left_margin - right_margin

    pitch = min(int(usable_w / num_weeks), int(round(31 * scale)))
    cell_size = max(12, int(round(pitch * 0.87)))
    grid_w = num_weeks * pitch - (pitch - cell_size)
    grid_h = 7 * pitch - (pitch - cell_size)

    # Center horizontally within the safe inner frame (accounting for weekday labels on left)
    grid_x = left_margin + max(0, (usable_w - grid_w) // 2)
    grid_y = int(round(164 * sy))

    # Load serif fonts
    title_font, font_used = load_serif_font(local_font, max(16, int(round(27 * scale))))
    meta_font, _ = load_serif_font(local_font, max(12, int(round(17 * scale))))
    label_font, _ = load_serif_font(local_font, max(12, int(round(16 * scale))))

    # Create transparent paint & typography layers so blending stays razor-clean
    paint_layer = Image.new("RGBA", (cw, ch), (0, 0, 0, 0))
    text_layer = Image.new("RGBA", (cw, ch), (0, 0, 0, 0))
    draw = ImageDraw.Draw(text_layer)

    # 1. Header line: rolling total on left, subtle handle on right
    total_label = f"{total_contributions:,} contributions in the last year"
    header_y = int(round(62 * sy))
    draw.text((grid_x, header_y), total_label, font=title_font, fill=INK_PRIMARY)

    handle_text = f"@{username}"
    hb = draw.textbbox((0, 0), handle_text, font=meta_font)
    handle_w = hb[2] - hb[0]
    draw.text(
        (grid_x + grid_w - handle_w, header_y + int(round(8 * sy))),
        handle_text,
        font=meta_font,
        fill=INK_MUTED,
    )

    # 2. Month labels (placed on the first week where each calendar month begins)
    month_y = grid_y - int(round(34 * sy))
    last_month_labeled: Optional[int] = None
    last_month_x = -999
    min_month_gap = int(round(pitch * 2.1))

    for col, week in enumerate(weeks):
        days = week.get("contributionDays", [])
        if not days:
            continue

        # Identify whether a new month starts within this week (or first week overall)
        first_day = dt.date.fromisoformat(days[0]["date"])
        week_month = first_day.month
        for d_info in days:
            d_obj = dt.date.fromisoformat(d_info["date"])
            if d_obj.day == 1:
                week_month = d_obj.month
                break

        col_x = grid_x + col * pitch
        if week_month != last_month_labeled and (col_x - last_month_x) >= min_month_gap:
            draw.text((col_x, month_y), MONTH_ABBR[week_month - 1], font=label_font, fill=INK_SECONDARY)
            last_month_labeled = week_month
            last_month_x = col_x

    # 3. Weekday labels (Mon, Wed, Fri -> rows 1, 3, 5 in Sunday-start GitHub calendar)
    weekday_labels = {1: "Mon", 3: "Wed", 5: "Fri"}
    for row_idx, label in weekday_labels.items():
        lb = draw.textbbox((0, 0), label, font=label_font)
        lw = lb[2] - lb[0]
        lh = lb[3] - lb[1]
        lx = grid_x - lw - int(round(16 * sx))
        ly = grid_y + row_idx * pitch + (cell_size - lh) // 2 - lb[1]
        draw.text((lx, ly), label, font=label_font, fill=INK_SECONDARY)

    # 4. Composite all 52-53 weeks of oil-painted contribution dabs
    for col, week in enumerate(weeks):
        days = week.get("contributionDays", [])
        for d_info in days:
            date_str = d_info["date"]
            d_obj = dt.date.fromisoformat(date_str)
            row = (d_obj.weekday() + 1) % 7  # Sunday=0 .. Saturday=6
            level = d_info.get("contributionLevel", "NONE")
            if level not in OIL_PALETTE:
                level = "NONE"

            # Deterministic per-day seed so each calendar date keeps its unique brushstroke
            seed_bytes = hashlib.sha256(f"{username}:{date_str}".encode("utf-8")).digest()
            day_rng = random.Random(int.from_bytes(seed_bytes[:8], "big"))

            strip_for_level: Optional[Image.Image] = None
            if loaded_strips and level != "NONE":
                strip_idx = min(len(loaded_strips) - 1, LEVEL_ORDER.index(level) - 1)
                strip_for_level = loaded_strips[strip_idx]

            dab_img = make_impasto_dab(
                dab_source,
                median_l=median_l,
                size=cell_size,
                level=level,
                rng=day_rng,
                texture_strip=strip_for_level,
            )

            jitter_x = day_rng.choice([-1, 0, 0, 1])
            jitter_y = day_rng.choice([-1, 0, 0, 1])
            dx = grid_x + col * pitch + (cell_size - dab_img.width) // 2 + jitter_x
            dy = grid_y + row * pitch + (cell_size - dab_img.height) // 2 + jitter_y

            composite_dab_with_relief(paint_layer, dab_img, dx, dy, level)

    # 5. Legend at bottom right: Less [][][][][] More
    legend_y = grid_y + grid_h + int(round(36 * sy))
    legend_cell = max(12, int(round(cell_size * 0.90)))
    legend_gap = max(4, int(round(6 * scale)))

    more_bbox = draw.textbbox((0, 0), "More", font=label_font)
    less_bbox = draw.textbbox((0, 0), "Less", font=label_font)
    more_w = more_bbox[2] - more_bbox[0]
    more_h = more_bbox[3] - more_bbox[1]
    less_w = less_bbox[2] - less_bbox[0]
    less_h = less_bbox[3] - less_bbox[1]

    blocks_w = 5 * legend_cell + 4 * legend_gap
    text_pad = int(round(12 * sx))
    total_legend_w = less_w + text_pad + blocks_w + text_pad + more_w
    legend_x = grid_x + grid_w - total_legend_w

    # "Less"
    draw.text(
        (legend_x, legend_y + (legend_cell - less_h) // 2 - less_bbox[1]),
        "Less",
        font=label_font,
        fill=INK_SECONDARY,
    )

    # 5 oil-painted legend dabs
    swatch_x = legend_x + less_w + text_pad
    for idx, lvl in enumerate(LEVEL_ORDER):
        leg_rng = random.Random(9001 + idx)
        strip_for_level = None
        if loaded_strips and lvl != "NONE":
            strip_for_level = loaded_strips[min(len(loaded_strips) - 1, idx - 1)]

        swatch = make_impasto_dab(
            dab_source,
            median_l=median_l,
            size=legend_cell,
            level=lvl,
            rng=leg_rng,
            texture_strip=strip_for_level,
        )
        sx_pos = swatch_x + idx * (legend_cell + legend_gap) + (legend_cell - swatch.width) // 2
        sy_pos = legend_y + (legend_cell - swatch.height) // 2
        composite_dab_with_relief(paint_layer, swatch, sx_pos, sy_pos, lvl)

    # "More"
    more_x = swatch_x + blocks_w + text_pad
    draw.text(
        (more_x, legend_y + (legend_cell - more_h) // 2 - more_bbox[1]),
        "More",
        font=label_font,
        fill=INK_SECONDARY,
    )

    # 6. Merge layers onto cream impasto canvas & save PNG
    final = Image.alpha_composite(canvas, paint_layer)
    final = Image.alpha_composite(final, text_layer).convert("RGB")
    output_path.parent.mkdir(parents=True, exist_ok=True)
    final.save(output_path, format="PNG", optimize=True)

    return output_path, font_used, total_contributions


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(
        description="Render an oil-painted GitHub contribution graph into assets2/contrib-graph.png."
    )
    parser.add_argument(
        "--demo",
        action="store_true",
        help="Render with realistic local sample contribution data (no GitHub token needed).",
    )
    parser.add_argument(
        "--username",
        default=os.environ.get("GH_USERNAME", DEFAULT_USERNAME),
        help=f"GitHub username to fetch (default: env GH_USERNAME or {DEFAULT_USERNAME}).",
    )
    return parser.parse_args()


def main() -> int:
    args = parse_args()
    username = (args.username or DEFAULT_USERNAME).strip()

    if args.demo:
        print(f"[demo] Generating realistic 365-day sample calendar for @{username}...")
        calendar = generate_demo_calendar()
    else:
        token = os.environ.get("GH_TOKEN") or os.environ.get("GITHUB_TOKEN")
        if not token:
            print(
                "Error: GH_TOKEN environment variable is required to query GitHub's GraphQL API.\n"
                "Tip: Run `python generate_contrib.py --demo` to render a local sample preview,\n"
                "     or set GH_TOKEN with a Personal Access Token (read:user scope).",
                file=sys.stderr,
            )
            return 1

        print(f"[live] Fetching rolling 365-day contribution calendar for @{username}...")
        calendar = fetch_github_calendar(username=username, token=token)

    out_path, font_used, total = render_contribution_painting(calendar, username=username)
    print(f"[done] Saved oil-painted contribution graph -> {out_path}")
    print(f"[info] Total contributions: {total:,} | Font: {font_used}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
