
# Transcending The Rabbit Hole — Vercel Site (with photos)

### Deploy to Vercel
1) Vercel → Add New → Project → **Upload** (use the **unzipped** folder)
2) Env var: `PODCAST_RSS_URL=https://feed.podbean.com/transcendingtherabbithole/feed.xml`
3) Deploy
4) Cron: Settings → Cron Jobs → Add → Path `/api/episodes/revalidate` → Weekly Tue 8:00 AM → America/Chicago

### Swap your logo (optional)
Replace `public/logo.svg` with your real logo (SVG/PNG).

### Host photos
Already embedded:
- `public/hosts/brandy.jpg`
- `public/hosts/annelise.jpg`
- `public/hosts/parker.jpg`
All other images placed in `public/uploads/` for later use.
