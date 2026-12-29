# PlayVoid — Global Short-Form Marketing Engine

Everything needed to launch and scale **PlayVoid** (`https://www.playvoid.live`) in global English on **TikTok**, **Instagram Reels**, and **YouTube Shorts**.

## Folder Structure

```text
marketing/
├── 01-profile-setup.md              # Handles, exact bios, UTM links, pins, highlights & SEO keywords
├── 02-7-day-content-plan.md         # Day 1–7 viral scripts, captions, hashtags, pinned comments & posting times
├── brand-assets/                    # Ready-to-upload visual kit
│   ├── avatar-1080x1080.png         # Profile avatar (TikTok / IG / YouTube)
│   ├── youtube-banner-2560x1440.png # YouTube Channel Art (1546x423 safe-zone aligned)
│   ├── ig-highlights/               # 4 matching Instagram Story Highlight covers
│   └── generate-brand-assets.py     # Re-generates all brand graphics anytime
└── video-engine/                    # 9:16 Vertical Video Generator (Remotion 1080x1920 @ 30fps)
    ├── data/week1-episodes.json     # Editable JSON config for all 7 days
    ├── scripts/fetch-track.mjs      # Pulls real hidden gems (600px art + 30s .m4a) from iTunes API
    ├── scripts/render-episode.mjs   # 1-command H.264 MP4 renderer (TikTok/Reels/Shorts ready)
    └── src/                         # 4 reusable templates: DepthDive, MysteryReveal, GlobalPassport, MoodShowcase
```

## Quick Start (Render a 9:16 Video in 2 Commands)

```bash
cd marketing/video-engine
npm install

# 1. Pull a real hidden gem (cover art + 30s audio preview) for Day 1:
npm run fetch-track -- --episode day-01
# (Or pass a specific PlayVoid ?track=<id> you found on playvoid.live:)
# npm run fetch-track -- --episode day-01 --track-id 123456789

# 2. Render 1080x1920 9:16 MP4 ready to upload to TikTok, Reels & Shorts:
npm run render:episode -- day-01
# Output -> marketing/video-engine/out/day-01.mp4
```

### Live Visual Editing (Remotion Studio)
```bash
npm run studio
```
Open Studio to scrub frames, swap text hooks, toggle `showSafeZones: true` (visualizes TikTok/Reels/Shorts UI margins), or switch between `PlayVoid-day-01` through `PlayVoid-day-07`.

### Batch Render Full Week
```bash
npm run fetch-track -- --all
npm run render:all
```
