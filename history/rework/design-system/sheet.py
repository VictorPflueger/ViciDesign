import json, sys, os
from PIL import Image, ImageDraw, ImageFont
r = json.load(open('out/render.json'))
theme = sys.argv[1] if len(sys.argv) > 1 else 'light'
names = sorted(r)
W, COLS, MAXH = 430, 3, 520
font = ImageFont.load_default()
os.makedirs('sheets', exist_ok=True)
for si in range(0, len(names), 9):
    group = names[si:si+9]
    tiles = []
    for n in group:
        im = Image.open(f'shots/{n}-{theme}.png').convert('RGB')
        h = min(r[n]['height'][theme] or im.height, im.height)
        im = im.crop((0, 0, im.width, h))
        sc = W / im.width
        im = im.resize((W, max(1, int(im.height * sc))))
        if im.height > MAXH: im = im.crop((0, 0, W, MAXH))
        tiles.append((n, im))
    rows = [tiles[i:i+COLS] for i in range(0, len(tiles), COLS)]
    H = sum(max(t[1].height for t in row) + 22 for row in rows)
    sheet = Image.new('RGB', (COLS * (W + 10) + 10, H + 10), (120, 120, 120))
    y = 5
    for row in rows:
        x = 10
        for n, im in row:
            d = ImageDraw.Draw(sheet); d.text((x, y + 4), f'{n} (h={r[n]["height"][theme]})', fill=(255, 255, 255), font=font)
            sheet.paste(im, (x, y + 18)); x += W + 10
        y += max(t[1].height for t in row) + 22
    sheet.save(f'sheets/{theme}-{si//9 + 1}.png')
print(len(names), 'cards')
