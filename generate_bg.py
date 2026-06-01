#!/usr/bin/env python3
from PIL import Image, ImageDraw, ImageFilter
import math

# Create a new image with warm color gradient background
width, height = 1600, 1000
image = Image.new('RGB', (width, height), '#f5ede0')

# Create gradient background (warm peachy tones)
pixels = image.load()
for y in range(height):
    for x in range(width):
        # Create a subtle warm gradient
        r = int(245 + (x / width) * 20)
        g = int(237 + (y / height) * 10)
        b = int(224 + (x / width) * -5)
        pixels[x, y] = (min(255, r), min(255, g), max(0, b))

# Draw window on the left
draw = ImageDraw.Draw(image, 'RGBA')

# Window frame - left side
window_x, window_y = 100, 80
window_w, window_h = 320, 380

# Outer frame (wood)
draw.rectangle([window_x, window_y, window_x + window_w, window_y + window_h], 
               outline='#c9a876', width=12, fill='#dab895')

# Inner window panes
pane_sep_x = window_x + window_w // 2
pane_sep_y = window_y + window_h // 2

# Glass panes
draw.rectangle([window_x + 12, window_y + 12, pane_sep_x - 6, pane_sep_y - 6], 
               fill='#d4e8f0', outline='#a8c5d1', width=2)
draw.rectangle([pane_sep_x + 6, window_y + 12, window_x + window_w - 12, pane_sep_y - 6], 
               fill='#d4e8f0', outline='#a8c5d1', width=2)
draw.rectangle([window_x + 12, pane_sep_y + 6, pane_sep_x - 6, window_y + window_h - 12], 
               fill='#d4e8f0', outline='#a8c5d1', width=2)
draw.rectangle([pane_sep_x + 6, pane_sep_y + 6, window_x + window_w - 12, window_y + window_h - 12], 
               fill='#d4e8f0', outline='#a8c5d1', width=2)

# Curtains - left
curtain_x1 = window_x - 80
curtain_y = window_y - 40
curtain_w = 80
curtain_h = 420

draw.polygon([(curtain_x1, curtain_y), (curtain_x1 + curtain_w, curtain_y),
              (curtain_x1 + curtain_w - 20, curtain_y + curtain_h),
              (curtain_x1 + 20, curtain_y + curtain_h)],
             fill='#e8d0cc', outline='#d4b8b0')

# Curtain folds
for i in range(3):
    fold_x = curtain_x1 + 15 + i * 20
    draw.line([(fold_x, curtain_y), (fold_x - 5, curtain_y + curtain_h)], fill='#d4b8b0', width=2)

# Curtains - right
curtain_x2 = window_x + window_w + 20
draw.polygon([(curtain_x2, curtain_y), (curtain_x2 + curtain_w, curtain_y),
              (curtain_x2 + curtain_w - 20, curtain_y + curtain_h),
              (curtain_x2 + 20, curtain_y + curtain_h)],
             fill='#e8d0cc', outline='#d4b8b0')

# Plant pot - bottom left
plant_x, plant_y = 150, 680
pot_w, pot_h = 120, 140
draw.ellipse([plant_x - pot_w//2, plant_y - pot_h//4, plant_x + pot_w//2, plant_y + pot_h], 
             fill='#d9967a', outline='#c97a5a', width=3)
# Pot rim
draw.ellipse([plant_x - pot_w//2 - 5, plant_y - pot_h//4 - 8, plant_x + pot_w//2 + 5, plant_y - pot_h//4 + 8], 
             fill='#e8a888', outline='#d4866a', width=2)

# Plant leaves
leaf_color = '#6ba856'
for i in range(4):
    angle = (i / 4) * 2 * math.pi
    leaf_x = plant_x + math.cos(angle) * 35
    leaf_y = plant_y - pot_h//4 + math.sin(angle) * 30
    draw.ellipse([leaf_x - 15, leaf_y - 25, leaf_x + 15, leaf_y + 25], fill=leaf_color)

# Table
table_x, table_y = 600, 520
table_w, table_h = 400, 250
draw.rectangle([table_x, table_y, table_x + table_w, table_y + table_h], 
               fill='#d4b59a', outline='#b89862', width=4)

# Table legs
leg_w = 20
legs = [(table_x + 40, table_y + table_h), (table_x + table_w - 40, table_y + table_h)]
for leg_x, leg_y in legs:
    draw.rectangle([leg_x - leg_w//2, leg_y, leg_x + leg_w//2, leg_y + 100], 
                   fill='#b89862', outline='#a07a4a', width=2)

# Lamp on table
lamp_base_x, lamp_base_y = table_x + 150, table_y + 80
draw.ellipse([lamp_base_x - 25, lamp_base_y - 25, lamp_base_x + 25, lamp_base_y + 25], 
             fill='#c9a876', outline='#a87a4a', width=2)
# Lamp stand
draw.rectangle([lamp_base_x - 5, lamp_base_y - 100, lamp_base_x + 5, lamp_base_y], 
               fill='#a87a4a', outline='#8a5a2a', width=1)
# Lampshade
shade_x, shade_y = lamp_base_x, lamp_base_y - 130
draw.polygon([(shade_x - 40, shade_y), (shade_x - 50, shade_y - 50),
              (shade_x + 50, shade_y - 50), (shade_x + 40, shade_y)],
             fill='#e8c8a0', outline='#d4a878', width=2)

# Laptop on table
laptop_x, laptop_y = table_x + 280, table_y + 60
laptop_w, laptop_h = 160, 100
draw.rectangle([laptop_x - laptop_w//2, laptop_y, laptop_x + laptop_w//2, laptop_y + laptop_h], 
               fill='#2c3e50', outline='#1a1a1a', width=2)
# Laptop screen
draw.rectangle([laptop_x - laptop_w//2 + 10, laptop_y + 10, laptop_x + laptop_w//2 - 10, laptop_y + laptop_h - 20], 
               fill='#3498db', outline='#2980b9', width=1)
# Heart on screen
heart_x, heart_y = laptop_x, laptop_y + 40
draw.ellipse([heart_x - 15, heart_y - 10, heart_x - 5, heart_y + 10], fill='#e74c3c')
draw.ellipse([heart_x + 5, heart_y - 10, heart_x + 15, heart_y + 10], fill='#e74c3c')
draw.polygon([(heart_x - 15, heart_y + 5), (heart_x, heart_y + 20), (heart_x + 15, heart_y + 5)], 
             fill='#e74c3c')

# Bookshelf on right
shelf_x, shelf_y = 1250, 200
shelf_w, shelf_h = 280, 500
draw.rectangle([shelf_x, shelf_y, shelf_x + shelf_w, shelf_y + shelf_h], 
               fill='#c8956f', outline='#a87a4a', width=4)

# Shelves
shelf_colors = ['#d4b59a', '#8a6a3a', '#d4b59a', '#8a6a3a', '#d4b59a']
for i, color in enumerate(shelf_colors):
    shelf_line_y = shelf_y + (i + 1) * (shelf_h // (len(shelf_colors) + 1))
    draw.rectangle([shelf_x + 2, shelf_line_y - 3, shelf_x + shelf_w - 2, shelf_line_y + 3], 
                   fill=color, outline='#6a4a2a', width=1)

# Books on shelves
book_positions = [
    (shelf_x + 20, shelf_y + 30, '#e8d0cc'),
    (shelf_x + 60, shelf_y + 30, '#d9967a'),
    (shelf_x + 100, shelf_y + 30, '#8b7d6b'),
    (shelf_x + 140, shelf_y + 30, '#c8956f'),
    (shelf_x + 20, shelf_y + 150, '#d4b59a'),
    (shelf_x + 60, shelf_y + 150, '#9b8b7e'),
    (shelf_x + 100, shelf_y + 150, '#d9967a'),
    (shelf_x + 140, shelf_y + 150, '#7a6a5a'),
]

for x, y, color in book_positions:
    draw.rectangle([x, y, x + 30, y + 120], fill=color, outline='#6a4a2a', width=1)

# Gift box at bottom right
gift_x, gift_y = 1350, 680
gift_w, gift_h = 180, 180
# Purple box
draw.rectangle([gift_x - gift_w//2, gift_y, gift_x + gift_w//2, gift_y + gift_h], 
               fill='#a85ba8', outline='#8a3a8a', width=3)
# Red ribbon
ribbon_w = 40
draw.rectangle([gift_x - ribbon_w//2, gift_y - 20, gift_x + ribbon_w//2, gift_y + gift_h + 20], 
               fill='#e74c3c', outline='#c0392b', width=2)
# Bow
bow_radius = 30
draw.ellipse([gift_x - bow_radius - 40, gift_y - bow_radius, gift_x - bow_radius + 40, gift_y + bow_radius], 
             fill='#e74c3c')
draw.ellipse([gift_x + bow_radius - 40, gift_y - bow_radius, gift_x + bow_radius + 40, gift_y + bow_radius], 
             fill='#e74c3c')

# Rug in center
rug_x, rug_y = 600, 650
rug_w, rug_h = 350, 200
# Outer circle (rug)
draw.ellipse([rug_x - rug_w//2, rug_y - rug_h//2, rug_x + rug_w//2, rug_y + rug_h//2], 
             fill='#e8dcc8', outline='#d4c4a8', width=2)
# Rug pattern
for i in range(3):
    draw.ellipse([rug_x - rug_w//2 + 20 + i*60, rug_y - rug_h//2 + 40, 
                  rug_x - rug_w//2 + 60 + i*60, rug_y - rug_h//2 + 100], 
                 outline='#c4a488', width=1)

# Apply slight blur for softness
image = image.filter(ImageFilter.GaussianBlur(radius=1))

# Save the image
image.save('/home/codebloodedsash/abhishekk/public/cozy_room_bg_new.png')
print("✅ New background image generated: cozy_room_bg_new.png")
print(f"Image size: {width}x{height}")
