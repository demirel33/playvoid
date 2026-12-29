#!/usr/bin/env python3
"""
Generates PlayVoid's global social brand assets matching playvoid.live exact tokens:
- avatar-1080x1080.png (TikTok / Instagram / YouTube profile picture)
- youtube-banner-2560x1440.png (YouTube Channel Art with 1546x423 safe zone)
- ig-highlights/{depth5,mystery,moods,try-free}.png (1080x1080 IG Story Highlight covers)
"""
import os
from playwright.sync_api import sync_playwright

OUT_DIR = os.path.dirname(os.path.abspath(__file__))
HIGHLIGHTS_DIR = os.path.join(OUT_DIR, "ig-highlights")
os.makedirs(HIGHLIGHTS_DIR, exist_ok=True)

FONTS_LINK = (
    '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?'
    'family=Syne:wght@700;800&family=DM+Sans:wght@500;600;700&display=swap" />'
)

AVATAR_HTML = f"""<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8" />
{FONTS_LINK}
<style>
  * {{ box-sizing: border-box; margin: 0; padding: 0; }}
  body {{
    width: 1080px; height: 1080px; overflow: hidden;
    background: #080810;
    display: flex; align-items: center; justify-content: center;
    position: relative;
    font-family: 'Syne', sans-serif;
  }}
  .blob1 {{
    position: absolute; width: 820px; height: 820px; border-radius: 50%;
    background: radial-gradient(circle, rgba(124,108,252,0.42) 0%, rgba(124,108,252,0) 70%);
    top: -160px; left: -140px;
  }}
  .blob2 {{
    position: absolute; width: 720px; height: 720px; border-radius: 50%;
    background: radial-gradient(circle, rgba(6,214,160,0.28) 0%, rgba(6,214,160,0) 70%);
    bottom: -180px; right: -160px;
  }}
  .ring-outer {{
    position: relative; z-index: 2;
    width: 640px; height: 640px; border-radius: 50%;
    background: radial-gradient(circle at 35% 30%, #171530 0%, #0b0b16 70%, #07070e 100%);
    border: 22px solid #7c6cfc;
    box-shadow:
      0 0 90px rgba(124,108,252,0.55),
      0 0 180px rgba(6,214,160,0.18),
      inset 0 0 60px rgba(124,108,252,0.28);
    display: flex; align-items: center; justify-content: center;
  }}
  .ring-inner {{
    position: absolute; inset: 34px; border-radius: 50%;
    border: 3px solid rgba(167,139,250,0.24);
  }}
  svg {{
    width: 280px; height: 280px; margin-left: 34px;
    filter: drop-shadow(0 0 36px rgba(6,214,160,0.65));
  }}
</style>
</head>
<body>
  <div class="blob1"></div>
  <div class="blob2"></div>
  <div class="ring-outer">
    <div class="ring-inner"></div>
    <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="playGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#06d6a0" />
          <stop offset="100%" stop-color="#34f5c5" />
        </linearGradient>
      </defs>
      <polygon points="18,12 88,50 18,88" fill="url(#playGrad)" stroke="url(#playGrad)" stroke-width="6" stroke-linejoin="round" />
    </svg>
  </div>
</body>
</html>
"""

BANNER_HTML = f"""<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8" />
{FONTS_LINK}
<style>
  * {{ box-sizing: border-box; margin: 0; padding: 0; }}
  body {{
    width: 2560px; height: 1440px; overflow: hidden;
    background: #080810;
    position: relative;
    display: flex; align-items: center; justify-content: center;
    font-family: 'DM Sans', sans-serif;
    color: #f0eeff;
  }}
  .blob1 {{
    position: absolute; width: 1500px; height: 1500px; border-radius: 50%;
    background: radial-gradient(circle, rgba(124,108,252,0.34) 0%, transparent 68%);
    top: -420px; left: 160px;
  }}
  .blob2 {{
    position: absolute; width: 1300px; height: 1300px; border-radius: 50%;
    background: radial-gradient(circle, rgba(6,214,160,0.24) 0%, transparent 68%);
    bottom: -440px; right: 180px;
  }}
  .grid-lines {{
    position: absolute; inset: 0;
    background-image:
      linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px),
      linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px);
    background-size: 80px 80px;
  }}
  /* Exact YouTube mobile/desktop universal safe area: 1546x423 centered */
  .safe-zone {{
    position: relative; z-index: 2;
    width: 1460px; height: 380px;
    display: flex; align-items: center; justify-content: center; gap: 68px;
  }}
  .icon-box {{
    width: 230px; height: 230px; border-radius: 50%; flex-shrink: 0;
    background: radial-gradient(circle at 35% 30%, #171530 0%, #0b0b16 75%);
    border: 10px solid #7c6cfc;
    box-shadow: 0 0 60px rgba(124,108,252,0.5), inset 0 0 30px rgba(124,108,252,0.25);
    display: flex; align-items: center; justify-content: center;
  }}
  .icon-box svg {{
    width: 96px; height: 96px; margin-left: 12px;
    filter: drop-shadow(0 0 22px rgba(6,214,160,0.65));
  }}
  .copy {{ display: flex; flex-direction: column; gap: 14px; }}
  .eyebrow {{
    font-size: 24px; font-weight: 700; letter-spacing: 0.22em;
    text-transform: uppercase; color: #a78bfa;
  }}
  .title {{
    font-family: 'Syne', sans-serif; font-weight: 800;
    font-size: 112px; line-height: 0.96; letter-spacing: -3px;
    color: #f0eeff;
  }}
  .title span {{ color: #a78bfa; }}
  .sub {{
    font-size: 36px; font-weight: 600; color: #d7d3f5; letter-spacing: -0.5px;
  }}
  .pills {{
    display: flex; align-items: center; gap: 16px; margin-top: 6px;
  }}
  .pill {{
    padding: 10px 24px; border-radius: 999px; font-size: 22px; font-weight: 600;
    background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.14);
    color: #b8b3d6;
  }}
  .pill.cta {{
    background: linear-gradient(135deg, #7c6cfc 0%, #5b4de0 100%);
    border-color: transparent; color: #fff;
    box-shadow: 0 0 32px rgba(124,108,252,0.45);
  }}
  .pill.mint {{
    background: rgba(6,214,160,0.14); border-color: rgba(6,214,160,0.45); color: #06d6a0;
  }}
</style>
</head>
<body>
  <div class="grid-lines"></div>
  <div class="blob1"></div>
  <div class="blob2"></div>
  <div class="safe-zone">
    <div class="icon-box">
      <svg viewBox="0 0 100 100">
        <polygon points="18,12 88,50 18,88" fill="#06d6a0" stroke="#06d6a0" stroke-width="6" stroke-linejoin="round" />
      </svg>
    </div>
    <div class="copy">
      <div class="eyebrow">Hidden Gems · Unknown Artists · 0 Algorithms</div>
      <div class="title">Play<span>Void</span></div>
      <div class="sub">Hear what the world missed.</div>
      <div class="pills">
        <div class="pill cta">www.playvoid.live →</div>
        <div class="pill mint">Depth 1 → Depth 5</div>
        <div class="pill">Free 30s Previews</div>
      </div>
    </div>
  </div>
</body>
</html>
"""

HIGHLIGHTS = [
    ("depth5", "DEPTH 5", "THE ABYSS", "#7c6cfc", "#06d6a0",
     '<circle cx="50" cy="50" r="34" fill="none" stroke="#a78bfa" stroke-width="5"/><circle cx="50" cy="50" r="22" fill="none" stroke="#7c6cfc" stroke-width="5"/><circle cx="50" cy="50" r="10" fill="#06d6a0"/>'),
    ("mystery", "MYSTERY", "TRACK", "#a78bfa", "#7c6cfc",
     '<circle cx="50" cy="50" r="34" fill="rgba(124,108,252,0.22)" stroke="#a78bfa" stroke-width="5"/><text x="50" y="66" text-anchor="middle" fill="#06d6a0" font-size="50" font-weight="800" font-family="Syne, sans-serif">?</text>'),
    ("moods", "MOODS", "5 VIBES", "#06d6a0", "#7c6cfc",
     '<rect x="20" y="44" width="10" height="32" rx="5" fill="#a78bfa"/><rect x="37" y="24" width="10" height="52" rx="5" fill="#7c6cfc"/><rect x="54" y="34" width="10" height="42" rx="5" fill="#06d6a0"/><rect x="71" y="18" width="10" height="58" rx="5" fill="#f0eeff"/>'),
    ("try-free", "TRY FREE", "PLAYVOID", "#06d6a0", "#a78bfa",
     '<circle cx="50" cy="50" r="36" fill="none" stroke="#7c6cfc" stroke-width="6"/><polygon points="41,32 70,50 41,68" fill="#06d6a0"/>'),
]

def highlight_html(title, sub, glow1, glow2, svg_inner):
    return f"""<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8" />
{FONTS_LINK}
<style>
  * {{ box-sizing: border-box; margin: 0; padding: 0; }}
  body {{
    width: 1080px; height: 1080px; overflow: hidden;
    background: #080810; position: relative;
    display: flex; flex-direction: column; align-items: center; justify-content: center;
    font-family: 'Syne', sans-serif; color: #f0eeff;
  }}
  .g1 {{
    position: absolute; width: 760px; height: 760px; border-radius: 50%;
    background: radial-gradient(circle, {glow1}44 0%, transparent 70%);
    top: 80px; left: 160px;
  }}
  .g2 {{
    position: absolute; width: 620px; height: 620px; border-radius: 50%;
    background: radial-gradient(circle, {glow2}33 0%, transparent 70%);
    bottom: 60px; right: 120px;
  }}
  .badge {{
    position: relative; z-index: 2;
    width: 620px; height: 620px; border-radius: 50%;
    background: rgba(20,20,34,0.88);
    border: 8px solid rgba(124,108,252,0.55);
    box-shadow: 0 0 80px rgba(124,108,252,0.35);
    display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 18px;
  }}
  svg {{ width: 200px; height: 200px; }}
  .title {{ font-size: 48px; font-weight: 800; letter-spacing: 0.04em; color: #f0eeff; }}
  .sub {{ font-family: 'DM Sans', sans-serif; font-size: 28px; font-weight: 700; letter-spacing: 0.2em; color: #06d6a0; }}
</style>
</head>
<body>
  <div class="g1"></div>
  <div class="g2"></div>
  <div class="badge">
    <svg viewBox="0 0 100 100">{svg_inner}</svg>
    <div class="title">{title}</div>
    <div class="sub">{sub}</div>
  </div>
</body>
</html>
"""

def main():
    with sync_playwright() as p:
        browser = p.chromium.launch(executable_path="/usr/bin/google-chrome")
        page = browser.new_page(device_scale_factor=1)

        # 1. Avatar 1080x1080
        page.set_viewport_size({"width": 1080, "height": 1080})
        page.set_content(AVATAR_HTML, wait_until="networkidle")
        page.wait_for_timeout(400)
        page.screenshot(path=os.path.join(OUT_DIR, "avatar-1080x1080.png"))

        # 2. YouTube Banner 2560x1440
        page.set_viewport_size({"width": 2560, "height": 1440})
        page.set_content(BANNER_HTML, wait_until="networkidle")
        page.wait_for_timeout(400)
        page.screenshot(path=os.path.join(OUT_DIR, "youtube-banner-2560x1440.png"))

        # 3. IG Highlights 1080x1080
        page.set_viewport_size({"width": 1080, "height": 1080})
        for slug, title, sub, g1, g2, svg_inner in HIGHLIGHTS:
            page.set_content(highlight_html(title, sub, g1, g2, svg_inner), wait_until="networkidle")
            page.wait_for_timeout(250)
            page.screenshot(path=os.path.join(HIGHLIGHTS_DIR, f"{slug}.png"))

        browser.close()
    print("Generated brand assets successfully!")

if __name__ == "__main__":
    main()
