# TODO: 正式ロゴに差し替え
from pathlib import Path
import subprocess
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
GREEN = '#0B6B32'
ACCENT = '#6DB42D'
fonts = subprocess.run(['fc-list', ':lang=ja', '-f', '%{file}\n'], capture_output=True, text=True).stdout.splitlines()
fallback = '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'
font_path = fonts[0] if fonts else fallback

def mark(image, box):
    d = ImageDraw.Draw(image)
    x, y, size = box
    d.ellipse((x, y, x+size, y+size), fill=GREEN)
    pad = size * .22
    d.arc((x+pad,y+pad,x+size-pad,y+size-pad), 205, 505, fill=ACCENT, width=max(2,int(size*.085)))
    d.line((x+size*.47,y+size*.65,x+size*.68,y+size*.36),fill='white',width=max(2,int(size*.055)))

logo = Image.new('RGB',(960,240),'white')
mark(logo,(32,40,160))
d = ImageDraw.Draw(logo)
text = '北海道未来創生協会' if fonts else 'HOKKAIDO MIRAI'
font = ImageFont.truetype(font_path,58 if fonts else 64)
d.text((226,82),text,font=font,fill=GREEN)
(ROOT/'public').mkdir(exist_ok=True)
logo.save(ROOT/'public/logo.png')
for name, size in [('icon.png',512),('apple-icon.png',180)]:
    im=Image.new('RGB',(size,size),'white')
    mark(im,(size*.12,size*.12,size*.76))
    im.save(ROOT/'src/app'/name)
og=Image.new('RGB',(1200,630),'#F4F6F5')
og.paste(logo,(120,155))
d=ImageDraw.Draw(og)
site_name='一般社団法人北海道未来創生協会' if fonts else 'HOKKAIDO MIRAI ASSOCIATION'
f=ImageFont.truetype(font_path,30)
b=d.textbbox((0,0),site_name,font=f)
d.text(((1200-b[2])/2,430),site_name,font=f,fill=GREEN)
og.save(ROOT/'src/app/opengraph-image.png')
