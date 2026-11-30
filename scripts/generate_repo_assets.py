#!/usr/bin/env python3
import os
import shutil
from PIL import Image, ImageDraw, ImageFont, ImageFilter

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
PROJECT_DIR = os.path.dirname(SCRIPT_DIR)
ASSETS_DIR = os.path.join(PROJECT_DIR, 'assets')
SCREENSHOTS_DIR = os.path.join(ASSETS_DIR, 'screenshots')
STORE_ASSETS_DIR = os.path.join(PROJECT_DIR, 'store-assets')

os.makedirs(SCREENSHOTS_DIR, exist_ok=True)

# 1. Copy screenshots
for i, name in enumerate(['running', 'sound', 'custom', 'light']):
    src = os.path.join(STORE_ASSETS_DIR, f"screenshot-{i+1}-{name}.png")
    dst = os.path.join(SCREENSHOTS_DIR, f"screenshot-{name}.png")
    if os.path.exists(src):
        shutil.copyfile(src, dst)

# Font helper
def get_font(size, bold=False):
    font_path = '/usr/share/fonts/liberation-sans-fonts/LiberationSans-Bold.ttf' if bold else '/usr/share/fonts/liberation-sans-fonts/LiberationSans-Regular.ttf'
    try:
        return ImageFont.truetype(font_path, size)
    except Exception:
        return ImageFont.load_default()

# 2. Generate 512x512 High-Res Brand Logo (assets/logo.png)
def generate_logo_512():
    size = 512
    img = Image.new('RGBA', (size, size), (0, 0, 0, 0))
    draw = ImageDraw.Draw(img)
    
    # Outer squircle container with sleek dark backdrop
    draw.rounded_rectangle([24, 24, size - 24, size - 24], radius=110, fill=(15, 15, 35, 255), outline=(255, 255, 255, 30), width=4)
    
    # Subtle radial inner ring
    draw.ellipse([80, 80, size - 80, size - 80], fill=(20, 24, 45, 255))
    
    # Ambient colored glow
    glow = Image.new('RGBA', (size, size), (0, 0, 0, 0))
    g_draw = ImageDraw.Draw(glow)
    g_draw.ellipse([140, 140, size - 140, size - 140], fill=(74, 222, 128, 80))
    glow_blurred = glow.filter(ImageFilter.GaussianBlur(50))
    img = Image.alpha_composite(img, glow_blurred)
    draw = ImageDraw.Draw(img)
    
    # Circular dial track
    center = size // 2
    radius = 140
    draw.arc([center - radius, center - radius, center + radius, center + radius],
             start=-90, end=270, fill=(255, 255, 255, 35), width=24)
             
    # Progress arc (emerald green, 75% completed)
    draw.arc([center - radius, center - radius, center + radius, center + radius],
             start=-90, end=170, fill=(74, 222, 128, 255), width=24)
             
    # Center tomato / focus icon
    draw.ellipse([center - 50, center - 40, center + 50, center + 60], fill=(244, 63, 94, 255))
    # Leaf stem
    draw.arc([center - 20, center - 65, center + 20, center - 35], start=0, end=180, fill=(74, 222, 128, 255), width=8)
    draw.ellipse([center - 6, center - 70, center + 6, center - 58], fill=(34, 197, 94, 255))
    
    out_path = os.path.join(ASSETS_DIR, 'logo.png')
    img.save(out_path, format='PNG')
    print(f"Generated high-res logo: {out_path}")

generate_logo_512()

# 3. Generate SVG Logo (assets/logo.svg)
def generate_logo_svg():
    svg_content = '''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512">
  <defs>
    <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0f0f23" />
      <stop offset="100%" stop-color="#1a1a36" />
    </linearGradient>
    <linearGradient id="arcGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#4ade80" />
      <stop offset="100%" stop-color="#22c55e" />
    </linearGradient>
    <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="16" result="blur" />
      <feComposite in="SourceGraphic" in2="blur" operator="over" />
    </filter>
  </defs>
  <!-- Background squircle -->
  <rect x="24" y="24" width="464" height="464" rx="110" fill="url(#bgGrad)" stroke="rgba(255,255,255,0.12)" stroke-width="4" />
  <!-- Inner disc -->
  <circle cx="256" cy="256" r="176" fill="#14182d" />
  <!-- Background circular track -->
  <circle cx="256" cy="256" r="140" fill="none" stroke="rgba(255,255,255,0.12)" stroke-width="24" />
  <!-- Active progress arc -->
  <path d="M 256,116 A 140,140 0 1,1 128,312" fill="none" stroke="url(#arcGrad)" stroke-width="24" stroke-linecap="round" filter="url(#glow)" />
  <!-- Focus Tomato body -->
  <ellipse cx="256" cy="266" rx="52" ry="50" fill="#f43f5e" />
  <!-- Tomato highlight -->
  <ellipse cx="240" cy="250" rx="14" ry="10" fill="#fb7185" opacity="0.6" />
  <!-- Tomato leaf & stem -->
  <path d="M 256,216 C 248,198 232,192 222,196 C 220,208 230,218 256,216 Z" fill="#4ade80" />
  <path d="M 256,216 C 264,198 280,192 290,196 C 292,208 282,218 256,216 Z" fill="#22c55e" />
  <circle cx="256" cy="214" r="5" fill="#15803d" />
</svg>
'''
    out_path = os.path.join(ASSETS_DIR, 'logo.svg')
    with open(out_path, 'w') as f:
        f.write(svg_content)
    print(f"Generated SVG logo: {out_path}")

generate_logo_svg()

# 4. Generate GitHub Hero Banner (assets/banner.png) 1280x480
def generate_repo_banner():
    w, h = 1280, 480
    base = Image.new('RGBA', (w, h), (11, 13, 23))
    
    # Sleek dark background gradient
    draw = ImageDraw.Draw(base)
    for y in range(h):
        factor = y / float(h)
        r = int(10 + (18 - 10) * factor)
        g = int(12 + (24 - 12) * factor)
        b = int(22 + (40 - 22) * factor)
        draw.line([(0, y), (w, y)], fill=(r, g, b, 255))
        
    # Ambient glows
    glow1 = Image.new('RGBA', (w, h), (0, 0, 0, 0))
    ImageDraw.Draw(glow1).ellipse([860, 80, 1260, 480], fill=(74, 222, 128, 45))
    glow1_blurred = glow1.filter(ImageFilter.GaussianBlur(80))
    base = Image.alpha_composite(base, glow1_blurred)
    
    glow2 = Image.new('RGBA', (w, h), (0, 0, 0, 0))
    ImageDraw.Draw(glow2).ellipse([100, 180, 450, 500], fill=(56, 189, 248, 30))
    glow2_blurred = glow2.filter(ImageFilter.GaussianBlur(80))
    base = Image.alpha_composite(base, glow2_blurred)
    
    draw = ImageDraw.Draw(base)
    
    # Left Column: Brand & Typography
    logo = Image.open(os.path.join(ASSETS_DIR, 'logo.png')).convert('RGBA')
    logo_scaled = logo.resize((84, 84), Image.Resampling.LANCZOS)
    base.paste(logo_scaled, (80, 70), logo_scaled)
    
    # Title
    font_title = get_font(44, bold=True)
    draw.text((180, 78), "Pomodoro Timer", font=font_title, fill=(255, 255, 255))
    
    # Tagline
    font_tagline = get_font(18, bold=False)
    draw.text((184, 126), "Interactive Circular Dial • Web Audio Alerts • 100% Offline", font=font_tagline, fill=(74, 222, 128))
    
    # Value statement
    font_desc = get_font(20, bold=False)
    draw.text((80, 190), "A clean, modern productivity Chrome extension built with React 18 & Manifest V3.", font=font_desc, fill=(228, 228, 231))
    draw.text((80, 222), "Designed to keep you in flow with effortless time-blocking and zero friction.", font=font_desc, fill=(161, 161, 170))
    
    # Feature Badges
    pills = [
        ("REACT 18", (97, 218, 251)),
        ("MANIFEST V3", (56, 189, 248)),
        ("WEB AUDIO API", (168, 85, 247)),
        ("ZERO TELEMETRY", (74, 222, 128)),
        ("CHROME WEB STORE READY", (244, 63, 94))
    ]
    px = 80
    py = 286
    font_pill = get_font(12, bold=True)
    for text, color in pills:
        bbox = draw.textbbox((0, 0), text, font=font_pill)
        pw = bbox[2] - bbox[0] + 24
        draw.rounded_rectangle([px, py, px + pw, py + 30], radius=15, fill=(*color, 25), outline=(*color, 160), width=1)
        draw.text((px + 12, py + 7), text, font=font_pill, fill=color)
        px += pw + 12

    # Bottom stats / highlights row
    font_stat_val = get_font(20, bold=True)
    font_stat_lbl = get_font(13, bold=False)
    stats = [
        ("0 ms", "Wakeup latency"),
        ("89 KB", "Clean production build"),
        ("0 KB", "Telemetry / 100% private"),
        ("4 Presets", "Synthesized Web Audio")
    ]
    sx = 80
    sy = 360
    for val, lbl in stats:
        draw.text((sx, sy), val, font=font_stat_val, fill=(255, 255, 255))
        draw.text((sx, sy + 24), lbl, font=font_stat_lbl, fill=(161, 161, 170))
        sx += 160
        
    # Right Column: Extension UI Preview (Centered Card)
    popup_path = '/tmp/pomodoro-store-build/popup_running.png'
    if os.path.exists(popup_path):
        popup_img = Image.open(popup_path).convert('RGBA')
        bbox = popup_img.getbbox()
        if bbox:
            popup_img = popup_img.crop(bbox)
        
        target_h = 420
        ratio = target_h / float(popup_img.height)
        target_w = int(popup_img.width * ratio)
        popup_scaled = popup_img.resize((target_w, target_h), Image.Resampling.LANCZOS)
        
        # Shadow
        shadow = Image.new('RGBA', (w, h), (0, 0, 0, 0))
        ImageDraw.Draw(shadow).rounded_rectangle([920 - 4, 30 + 6, 920 + target_w + 4, 30 + target_h + 18], radius=20, fill=(0, 0, 0, 160))
        shadow_blurred = shadow.filter(ImageFilter.GaussianBlur(16))
        base = Image.alpha_composite(base, shadow_blurred)
        
        base.paste(popup_scaled, (920, 30), popup_scaled)
        
    out_path = os.path.join(ASSETS_DIR, 'banner.png')
    base.convert('RGB').save(out_path, quality=95)
    print(f"Generated repository hero banner: {out_path}")

generate_repo_banner()
print("All repository visual assets successfully generated in assets/!")
