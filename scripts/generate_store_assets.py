#!/usr/bin/env python3
import os
import subprocess
import sys
from PIL import Image, ImageDraw, ImageFont, ImageFilter

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
PROJECT_DIR = os.path.dirname(SCRIPT_DIR)
ASSETS_DIR = os.path.join(PROJECT_DIR, 'store-assets')
TMP_DIR = '/tmp/pomodoro-store-build'

os.makedirs(ASSETS_DIR, exist_ok=True)
os.makedirs(TMP_DIR, exist_ok=True)

# Copy icon-128
icon_src = os.path.join(PROJECT_DIR, 'public/assets/icon128.png') if os.path.exists(os.path.join(PROJECT_DIR, 'public/assets/icon128.png')) else os.path.join(PROJECT_DIR, 'public/icons/icon-128.png')
subprocess.run(['cp', icon_src, os.path.join(ASSETS_DIR, 'icon-128.png')], check=True)

# 1. Compile SCSS to CSS
css_path = os.path.join(TMP_DIR, 'style.css')
sass_bin = os.path.join(PROJECT_DIR, 'node_modules/.bin/sass')
subprocess.run([sass_bin, os.path.join(PROJECT_DIR, 'src/components/PomodoroTimer/PomodoroTimer.scss'), css_path], check=True)

with open(css_path, 'r') as f:
    compiled_css = f.read()

# Font helper
def get_font(size, bold=False):
    font_path = '/usr/share/fonts/liberation-sans-fonts/LiberationSans-Bold.ttf' if bold else '/usr/share/fonts/liberation-sans-fonts/LiberationSans-Regular.ttf'
    try:
        return ImageFont.truetype(font_path, size)
    except Exception:
        return ImageFont.load_default()

# 2. Generate HTML mockups for Chrome screenshotting
def create_html(mode='dark', time_str='25:00', progress=1.0, is_running=False, active_preset=25, custom_val='', sound_open=False, sound_preset='chime', sound_vol=70, theme='dark'):
    circumference = 2 * 3.14159265 * 100
    offset = circumference * (1 - progress)
    if theme == 'light':
        timer_color = '#16a34a' if progress > 0.5 else ('#d97706' if progress > 0.2 else '#dc2626')
        track_color = 'rgba(15, 23, 42, 0.1)'
    else:
        timer_color = '#4ade80' if progress > 0.5 else ('#fbbf24' if progress > 0.2 else '#f87171')
        track_color = 'rgba(255, 255, 255, 0.1)'
    
    presets_html = ''
    for p in [5, 15, 25, 45, 60]:
        active_cls = 'active' if p == active_preset and not custom_val else ''
        presets_html += f'<button class="quick-btn {active_cls}">{p}m</button>\n'
    
    custom_active = 'active custom-active' if custom_val else ''
    presets_html += f'<input type="text" placeholder="Custom" value="{custom_val}" class="quick-btn quick-btn-input {custom_active}" />\n'
    
    sound_panel_html = ''
    if sound_open:
        sound_panel_html = f'''
        <div class="sound-settings-panel" id="sound-settings-panel" style="display: block;">
          <div class="sound-presets">
            <button class="sound-preset {'active' if sound_preset == 'chime' else ''}">Chime</button>
            <button class="sound-preset {'active' if sound_preset == 'bell' else ''}">Bell</button>
            <button class="sound-preset {'active' if sound_preset == 'marimba' else ''}">Marimba</button>
            <button class="sound-preset {'active' if sound_preset == 'digital' else ''}">Digital</button>
          </div>
          <label class="sound-volume">
            <span class="sound-volume-label">Volume</span>
            <input type="range" min="0" max="1" step="0.05" value="{sound_vol/100}" />
            <span class="sound-volume-value">{sound_vol}%</span>
          </label>
        </div>
        '''
        
    controls_html = f'''
    <button class="btn btn-stop">Stop</button>
    <button class="btn btn-reset">Reset</button>
    ''' if is_running else f'''
    <button class="btn btn-start">Start</button>
    <button class="btn btn-reset">Reset</button>
    '''
    
    status_label = 'Running' if is_running else 'Stopped'
    status_cls = 'status-running' if is_running else 'status-stopped'

    return f'''<!DOCTYPE html>
<html lang="en" data-theme="{theme}">
<head>
  <meta charset="UTF-8">
  <style>
    {compiled_css}
    html, body {{
      margin: 0;
      padding: 0;
      background: transparent;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    }}
    body {{
      width: 280px;
      padding: 4px;
      box-sizing: border-box;
    }}
    .pomodoro-container {{
      max-width: 272px;
      margin: 0 auto;
    }}
  </style>
</head>
<body>
  <div class="pomodoro-container">
    <div class="pomodoro-header">
      <h3>Pomodoro Timer</h3>
    </div>
    <div class="timer-display">
      <svg width="220" height="220" viewBox="0 0 220 220" class="timer-svg">
        <circle cx="110" cy="110" r="100" fill="none" stroke="{track_color}" stroke-width="8" class="dial-track"></circle>
        <circle cx="110" cy="110" r="100" fill="none" stroke="{timer_color}" stroke-width="8"
                stroke-dasharray="{circumference}" stroke-dashoffset="{offset}" stroke-linecap="round"
                transform="rotate(-90 110 110)" class="progress-circle"></circle>
        <text x="110" y="110" text-anchor="middle" dominant-baseline="middle"
              font-size="28" font-weight="bold" fill="var(--text-primary)">
          {time_str}
        </text>
      </svg>
    </div>
    <div class="timer-controls">
      {controls_html}
    </div>
    <div class="quick-select">
      <div class="quick-select-label">Quick Set</div>
      <div class="quick-select-buttons">
        {presets_html}
      </div>
    </div>
    <div class="sound-settings">
      <button type="button" class="sound-settings-toggle">
        <span class="sound-settings-title">Sound</span>
        <span class="sound-settings-summary">{sound_preset.capitalize()}</span>
        <svg class="chevron {'open' if sound_open else ''}" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <polyline points="6 9 12 15 18 9"></polyline>
        </svg>
      </button>
      {sound_panel_html}
    </div>
    <div class="pomodoro-footer">
      <div class="status">
        Status: <span class="{status_cls}">{status_label}</span>
      </div>
      <button class="sound-toggle" title="Sound: ON">
        <svg class="icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
          <path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path>
          <path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path>
        </svg>
        <span class="toggle-indicator">ON</span>
      </button>
      <button class="theme-toggle" title="Switch Theme">
        <svg class="icon {'sun-icon' if theme == 'dark' else 'moon-icon'}" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          {'<circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>' if theme == 'dark' else '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>'}
        </svg>
      </button>
      <button class="auto-open-toggle" title="Auto-open: ON">
        <svg class="icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"></path>
          <polyline points="10 17 15 12 10 7"></polyline>
          <line x1="15" y1="12" x2="3" y2="12"></line>
        </svg>
        <span class="toggle-indicator">ON</span>
      </button>
    </div>
  </div>
</body>
</html>
'''

# Configurations for 4 screenshots
configs = [
    {
        'id': 'running',
        'html_params': {'time_str': '24:18', 'progress': 0.97, 'is_running': True, 'active_preset': 25, 'theme': 'dark'},
        'badge': 'FOCUS & FLOW',
        'badge_color': (74, 222, 128),
        'title': 'Interactive Circular Focus Timer',
        'desc': 'Visual countdown dial with live progress indicator, one-click quick presets, and distraction-free controls.',
        'glow_color': (74, 222, 128, 40)
    },
    {
        'id': 'sound',
        'html_params': {'time_str': '25:00', 'progress': 1.0, 'is_running': False, 'active_preset': 25, 'sound_open': True, 'sound_preset': 'chime', 'sound_vol': 70, 'theme': 'dark'},
        'badge': 'WEB AUDIO SYNTHESIS',
        'badge_color': (56, 189, 248),
        'title': 'Synthesized Completion Alerts',
        'desc': '4 pleasant audio presets (Chime, Bell, Marimba, Digital) synthesized in real time with zero external audio bloat.',
        'glow_color': (56, 189, 248, 40)
    },
    {
        'id': 'custom',
        'html_params': {'time_str': '50:00', 'progress': 1.0, 'is_running': False, 'active_preset': None, 'custom_val': '50', 'theme': 'dark'},
        'badge': 'VERSATILE TIMING',
        'badge_color': (244, 63, 94),
        'title': 'Flexible Custom Durations',
        'desc': 'Seamlessly configure any work or break interval between 1 and 180 minutes by dragging the dial or typing.',
        'glow_color': (244, 63, 94, 40)
    },
    {
        'id': 'light',
        'html_params': {'time_str': '15:00', 'progress': 1.0, 'is_running': False, 'active_preset': 15, 'theme': 'light'},
        'badge': 'ACCESSIBLE DESIGN',
        'badge_color': (168, 85, 247),
        'title': 'High-Contrast Light & Dark Themes',
        'desc': 'Modern glassmorphic aesthetic tuned for maximum readability in bright rooms and late-night focus sessions alike.',
        'glow_color': (168, 85, 247, 40)
    }
]

# 3. Render HTMLs via headless Chrome
for idx, cfg in enumerate(configs):
    html_file = os.path.join(TMP_DIR, f"popup_{cfg['id']}.html")
    png_file = os.path.join(TMP_DIR, f"popup_{cfg['id']}.png")
    
    with open(html_file, 'w') as f:
        f.write(create_html(**cfg['html_params']))
    
    cmd = [
        'google-chrome',
        '--headless',
        '--disable-gpu',
        '--force-device-scale-factor=2',
        '--window-size=300,560',
        '--hide-scrollbars',
        f'--screenshot={png_file}',
        f'file://{html_file}'
    ]
    subprocess.run(cmd, check=True)
    cfg['png_file'] = png_file

# Helper: Create gradient canvas
def create_gradient_bg(w, h, top_color, bottom_color):
    base = Image.new('RGBA', (w, h), top_color)
    top_r, top_g, top_b = top_color[:3]
    bot_r, bot_g, bot_b = bottom_color[:3]
    
    draw = ImageDraw.Draw(base)
    for y in range(h):
        factor = y / float(h)
        r = int(top_r + (bot_r - top_r) * factor)
        g = int(top_g + (bot_g - top_g) * factor)
        b = int(top_b + (bot_b - top_b) * factor)
        draw.line([(0, y), (w, y)], fill=(r, g, b, 255))
    return base

# Add ambient glow
def add_glow(canvas, center_x, center_y, radius, color):
    glow_img = Image.new('RGBA', canvas.size, (0, 0, 0, 0))
    draw = ImageDraw.Draw(glow_img)
    draw.ellipse([center_x - radius, center_y - radius, center_x + radius, center_y + radius], fill=color)
    glow_blurred = glow_img.filter(ImageFilter.GaussianBlur(radius // 2))
    return Image.alpha_composite(canvas, glow_blurred)

# 4. Generate 1280x800 Store Screenshots
for idx, cfg in enumerate(configs):
    w, h = 1280, 800
    canvas = create_gradient_bg(w, h, (11, 13, 23), (18, 22, 38))
    
    # Ambient glow
    canvas = add_glow(canvas, 880, 420, 260, cfg['glow_color'])
    
    draw = ImageDraw.Draw(canvas)
    
    # Left Content Column (Typography)
    # Badge Pill
    badge_text = cfg['badge']
    font_badge = get_font(14, bold=True)
    bbox = draw.textbbox((0, 0), badge_text, font=font_badge)
    bw = bbox[2] - bbox[0] + 28
    bh = 32
    bx, by = 100, 220
    
    # Draw badge background
    draw.rounded_rectangle([bx, by, bx + bw, by + bh], radius=16, fill=(255, 255, 255, 12), outline=(*cfg['badge_color'], 180), width=1)
    draw.text((bx + 14, by + 7), badge_text, font=font_badge, fill=cfg['badge_color'])
    
    # Title
    font_title = get_font(40, bold=True)
    title_words = cfg['title'].split(' ')
    title_lines = []
    current_line = []
    for word in title_words:
        if len(' '.join(current_line + [word])) > 22:
            title_lines.append(' '.join(current_line))
            current_line = [word]
        else:
            current_line.append(word)
    if current_line:
        title_lines.append(' '.join(current_line))
    
    ty = by + 56
    for line in title_lines:
        draw.text((100, ty), line, font=font_title, fill=(255, 255, 255))
        ty += 48
    
    # Description
    font_desc = get_font(20, bold=False)
    desc_words = cfg['desc'].split(' ')
    desc_lines = []
    current_line = []
    for word in desc_words:
        if len(' '.join(current_line + [word])) > 36:
            desc_lines.append(' '.join(current_line))
            current_line = [word]
        else:
            current_line.append(word)
    if current_line:
        desc_lines.append(' '.join(current_line))
        
    dy = ty + 18
    for line in desc_lines:
        draw.text((100, dy), line, font=font_desc, fill=(161, 161, 170))
        dy += 30
        
    # Feature Highlights Checklist
    font_check = get_font(16, bold=True)
    features = [
        "100% Offline • Zero Telemetry",
        "Manifest V3 Service Worker",
        "Chrome 116+ Offscreen Audio"
    ]
    cy = dy + 32
    for feat in features:
        draw.ellipse([100, cy + 4, 110, cy + 14], fill=(*cfg['badge_color'], 255))
        draw.text((122, cy), feat, font=font_check, fill=(228, 228, 231))
        cy += 28

    # Right Content: Extension UI Popup
    popup_img = Image.open(cfg['png_file']).convert('RGBA')
    # Crop transparent borders if any
    bbox = popup_img.getbbox()
    if bbox:
        popup_img = popup_img.crop(bbox)
        
    # Scale slightly for pleasant proportion
    target_height = 620
    ratio = target_height / float(popup_img.height)
    target_width = int(popup_img.width * ratio)
    popup_scaled = popup_img.resize((target_width, target_height), Image.Resampling.LANCZOS)
    
    # Drop shadow for card
    shadow = Image.new('RGBA', canvas.size, (0, 0, 0, 0))
    s_draw = ImageDraw.Draw(shadow)
    px = 750
    py = (h - target_height) // 2
    s_draw.rounded_rectangle([px - 4, py + 8, px + target_width + 4, py + target_height + 24], radius=24, fill=(0, 0, 0, 160))
    shadow_blurred = shadow.filter(ImageFilter.GaussianBlur(16))
    canvas = Image.alpha_composite(canvas, shadow_blurred)
    
    # Paste popup
    canvas.paste(popup_scaled, (px, py), popup_scaled)
    
    # Save screenshot
    out_name = f"screenshot-{idx+1}-{cfg['id']}.png"
    out_path = os.path.join(ASSETS_DIR, out_name)
    canvas.convert('RGB').save(out_path, quality=95)
    print(f"Generated screenshot: {out_name}")

# 5. Small Promo Tile (440x280 px)
def generate_small_tile():
    w, h = 440, 280
    canvas = create_gradient_bg(w, h, (11, 13, 23), (20, 26, 46))
    canvas = add_glow(canvas, 340, 140, 160, (74, 222, 128, 50))
    
    draw = ImageDraw.Draw(canvas)
    
    # Icon
    icon = Image.open(os.path.join(ASSETS_DIR, 'icon-128.png')).convert('RGBA')
    icon_scaled = icon.resize((64, 64), Image.Resampling.LANCZOS)
    canvas.paste(icon_scaled, (36, 40), icon_scaled)
    
    # Title
    font_title = get_font(26, bold=True)
    draw.text((36, 122), "Pomodoro Timer", font=font_title, fill=(255, 255, 255))
    
    # Subtitle
    font_sub = get_font(15, bold=False)
    draw.text((36, 158), "Circular focus clock & audio alerts", font=font_sub, fill=(161, 161, 170))
    
    # Badge Pill
    font_badge = get_font(12, bold=True)
    draw.rounded_rectangle([36, 198, 170, 226], radius=14, fill=(74, 222, 128, 30), outline=(74, 222, 128, 180), width=1)
    draw.text((48, 204), "100% OFFLINE", font=font_badge, fill=(74, 222, 128))
    
    draw.rounded_rectangle([180, 198, 314, 226], radius=14, fill=(56, 189, 248, 30), outline=(56, 189, 248, 180), width=1)
    draw.text((192, 204), "MANIFEST V3", font=font_badge, fill=(56, 189, 248))
    
    # Decorative subtle circular dial illustration on right
    draw.arc([270, 40, 420, 190], start=-90, end=180, fill=(74, 222, 128, 200), width=6)
    draw.arc([270, 40, 420, 190], start=180, end=270, fill=(255, 255, 255, 30), width=6)
    
    font_timer = get_font(22, bold=True)
    draw.text((314, 102), "25:00", font=font_timer, fill=(255, 255, 255))
    
    out_path = os.path.join(ASSETS_DIR, 'promo-tile-small-440x280.png')
    canvas.convert('RGB').save(out_path, quality=95)
    print("Generated small promo tile: promo-tile-small-440x280.png")

generate_small_tile()

# 6. Marquee Promo Tile (1400x560 px)
def generate_marquee_tile():
    w, h = 1400, 560
    canvas = create_gradient_bg(w, h, (10, 12, 22), (18, 24, 42))
    canvas = add_glow(canvas, 1050, 280, 320, (74, 222, 128, 50))
    canvas = add_glow(canvas, 300, 280, 260, (56, 189, 248, 30))
    
    draw = ImageDraw.Draw(canvas)
    
    # Left Hero Typography
    icon = Image.open(os.path.join(ASSETS_DIR, 'icon-128.png')).convert('RGBA')
    icon_scaled = icon.resize((80, 80), Image.Resampling.LANCZOS)
    canvas.paste(icon_scaled, (100, 80), icon_scaled)
    
    font_brand = get_font(48, bold=True)
    draw.text((200, 94), "Pomodoro Timer", font=font_brand, fill=(255, 255, 255))
    
    font_hero = get_font(28, bold=False)
    draw.text((100, 190), "Stay in flow with the circular focus clock.", font=font_hero, fill=(228, 228, 231))
    
    font_sub = get_font(18, bold=False)
    draw.text((100, 236), "Interactive circular dial, synthesized Web Audio chimes, customizable intervals,", font=font_sub, fill=(161, 161, 170))
    draw.text((100, 264), "and background notifications built for effortless daily productivity.", font=font_sub, fill=(161, 161, 170))
    
    # Feature Pills
    pills = [
        ("CIRCULAR DIAL", (74, 222, 128)),
        ("WEB AUDIO ALERTS", (56, 189, 248)),
        ("DARK & LIGHT THEMES", (168, 85, 247)),
        ("100% OFFLINE & PRIVATE", (244, 63, 94))
    ]
    px = 100
    py = 330
    font_pill = get_font(13, bold=True)
    for text, color in pills:
        bbox = draw.textbbox((0, 0), text, font=font_pill)
        pw = bbox[2] - bbox[0] + 28
        draw.rounded_rectangle([px, py, px + pw, py + 32], radius=16, fill=(*color, 25), outline=(*color, 160), width=1)
        draw.text((px + 14, py + 7), text, font=font_pill, fill=color)
        px += pw + 14

    # Right Hero UI Mockup
    popup_img = Image.open(os.path.join(TMP_DIR, 'popup_running.png')).convert('RGBA')
    bbox = popup_img.getbbox()
    if bbox:
        popup_img = popup_img.crop(bbox)
        
    target_height = 480
    ratio = target_height / float(popup_img.height)
    target_width = int(popup_img.width * ratio)
    popup_scaled = popup_img.resize((target_width, target_height), Image.Resampling.LANCZOS)
    
    # Shadow
    shadow = Image.new('RGBA', canvas.size, (0, 0, 0, 0))
    s_draw = ImageDraw.Draw(shadow)
    sx = 920
    sy = (h - target_height) // 2
    s_draw.rounded_rectangle([sx - 4, sy + 8, sx + target_width + 4, sy + target_height + 24], radius=24, fill=(0, 0, 0, 170))
    shadow_blurred = shadow.filter(ImageFilter.GaussianBlur(16))
    canvas = Image.alpha_composite(canvas, shadow_blurred)
    
    canvas.paste(popup_scaled, (sx, sy), popup_scaled)
    
    out_path = os.path.join(ASSETS_DIR, 'promo-marquee-1400x560.png')
    canvas.convert('RGB').save(out_path, quality=95)
    print("Generated marquee promo tile: promo-marquee-1400x560.png")

generate_marquee_tile()
print("All store visual assets successfully generated in store-assets/!")
