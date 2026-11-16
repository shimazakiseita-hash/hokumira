"""ブランド素材とサイト文言からOGP画像を生成。"""
import argparse
import re
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
parser = argparse.ArgumentParser()
parser.add_argument("--font", required=True)
args = parser.parse_args()
copy = (ROOT / "src/content/site.ts").read_text()
lines = re.search(r'catchcopy: \[(.*?)\]', copy).group(1)
lines = re.findall(r'"([^"]+)"', lines)
brand_source = re.search(r"export const brand = \{(.*?)\};", copy).group(1)
brand = dict(re.findall(r'(small|name): "([^"]+)"', brand_source))
canvas = Image.new("RGBA", (2400, 1260), "white")
silhouette = Image.open(ROOT / "public/brand/hokkaido-silhouette.png").convert("RGBA")
silhouette.thumbnail((1060, 1060))
silhouette.putalpha(silhouette.getchannel("A").point(lambda a: round(a * .08)))
canvas.alpha_composite(silhouette, (1430, 50))
mark = Image.open(ROOT / "public/logo-mark.png").convert("RGBA")
mark.thumbnail((140, 128))
canvas.alpha_composite(mark, (112, 96))
draw = ImageDraw.Draw(canvas)
font = ImageFont.truetype(args.font, 48)
font.set_variation_by_name("Bold")
draw.text((286, 125), brand["small"] + " " + brand["name"], font=font, fill="#03602B")
font = ImageFont.truetype(args.font, 104)
font.set_variation_by_name("Bold")
for index, line in enumerate(lines):
    draw.text((120, 390 + index * 164), line, font=font, fill="#1A2420")
# 曲線を細かく補間する
for color, upper, lower in [("#007DDC", (1120, 1270, 1080, 830), (1120, 1390, 1210, 830)), ("#68B102", (1140, 1370, 1210, 970), (1140, 1450, 1370, 970)), ("#9DCC5B", (1170, 1450, 1400, 1120), (1170, 1520, 1510, 1120))]:
    def curve(points):
        return [(int(-180 + t * 2760), int((1-t)**3*points[0]+3*(1-t)**2*t*points[1]+3*(1-t)*t*t*points[2]+t**3*points[3])) for t in [i/200 for i in range(201)]]
    draw.polygon(curve(upper) + curve(lower)[::-1], fill=color)
path = ROOT / "src/app/opengraph-image.png"
canvas.convert("RGB").resize((1200, 630), Image.Resampling.LANCZOS).save(path)
print(path)
