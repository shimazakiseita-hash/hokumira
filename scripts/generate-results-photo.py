import argparse
from io import BytesIO
from pathlib import Path

from PIL import Image, ImageCms

parser = argparse.ArgumentParser()
parser.add_argument("source", type=Path)
args = parser.parse_args()

with Image.open(args.source) as source:
    if source.info.get("icc_profile"):
        source = ImageCms.profileToProfile(
            source,
            ImageCms.ImageCmsProfile(BytesIO(source.info["icc_profile"])),
            ImageCms.createProfile("sRGB"),
            outputMode="RGB",
        )
    crop = source.convert("RGB").crop((336, 1008, 6384, 3830))
    resized = crop.resize((2000, round(crop.height * 2000 / crop.width)), Image.Resampling.LANCZOS)
    clean = Image.new("RGB", resized.size)
    clean.paste(resized)
    output = Path(__file__).resolve().parent.parent / "public/images/results-group.jpg"
    output.parent.mkdir(parents=True, exist_ok=True)
    clean.save(output, quality=82, progressive=True, optimize=True)
    print(f"{output}: {clean.width}x{clean.height}")
