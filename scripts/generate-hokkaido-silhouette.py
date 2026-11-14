# 北海道本島の輪郭（Natural Earth, パブリックドメイン）からFV用シルエットを生成する
import json
import math
from PIL import Image, ImageDraw

WIDTH, SCALE = 1200, 4
pts = json.load(open("assets/brand/hokkaido.json"))["coordinates"]
k = math.cos(math.radians(43.5))
xs = [lon * k for lon, _ in pts]
ys = [-lat for _, lat in pts]
x0, y0 = min(xs), min(ys)
ratio = WIDTH / (max(xs) - x0)
height = round((max(ys) - y0) * ratio)
img = Image.new("L", (WIDTH * SCALE, height * SCALE))
ImageDraw.Draw(img).polygon([((x - x0) * ratio * SCALE, (y - y0) * ratio * SCALE) for x, y in zip(xs, ys)], fill=255)
mask = img.resize((WIDTH, height), Image.LANCZOS)
out = Image.new("RGBA", (WIDTH, height), "#03602B")
out.putalpha(mask)
out.save("public/brand/hokkaido-silhouette.png", optimize=True)
print(WIDTH, height)
