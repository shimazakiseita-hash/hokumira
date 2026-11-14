"""Generate web logo assets from the association's transparent original (Pillow)."""
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
RESAMPLE = Image.Resampling.LANCZOS


def content_bbox(image):
    mask = image.getchannel("A").point(lambda alpha: 255 if alpha > 128 else 0)
    box = mask.getbbox()
    if box is None:
        raise ValueError("Logo has no visible content")
    return box


def fit(image, width, height):
    result = image.copy()
    result.thumbnail((width, height), RESAMPLE)
    return result


def save(image, relative_path):
    path = ROOT / relative_path
    path.parent.mkdir(parents=True, exist_ok=True)
    image.save(path)
    print(f"{relative_path}: {image.width}x{image.height}")


source = Image.open(ROOT / "assets/logo/logo-transparent.png").convert("RGBA")
left, top, right, bottom = content_bbox(source)
full = source.crop((left, top, right, bottom))
pad_x, pad_y = round(full.width * .04), round(full.height * .04)
padded = Image.new("RGBA", (full.width + pad_x * 2, full.height + pad_y * 2))
padded.paste(full, (pad_x, pad_y))
save(fit(padded, 1200, padded.height), "public/logo.png")

# The first run of >=20 empty rows after visible content separates mark and text.
alpha = source.getchannel("A").point(lambda value: 255 if value > 128 else 0)
gap_start = None
for row in range(top, bottom):
    if alpha.crop((0, row, source.width, row + 1)).getbbox() is None:
        if gap_start is None:
            gap_start = row
        if row - gap_start + 1 >= 20:
            break
    else:
        gap_start = None
else:
    raise ValueError("Cannot find transparent gap between mark and text")
mark_region = source.crop((0, top, source.width, gap_start))
mark = mark_region.crop(content_bbox(mark_region))
save(fit(mark, mark.width, 256), "public/logo-mark.png")

for filename, size in (("icon.png", 512), ("apple-icon.png", 180)):
    canvas = Image.new("RGB", (size, size), "white")
    scaled = fit(mark, round(size * .8), round(size * .8))
    canvas.paste(scaled, ((size - scaled.width) // 2, (size - scaled.height) // 2), scaled)
    save(canvas, f"src/app/{filename}")

og = Image.new("RGB", (1200, 630), "white")
scaled = fit(full, 1200, 420)
og.paste(scaled, ((og.width - scaled.width) // 2, (og.height - scaled.height) // 2), scaled)
save(og, "src/app/opengraph-image.png")
