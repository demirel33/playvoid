#!/usr/bin/env node
/**
 * Fetches real 30-second audio previews + 600x600 cover artwork from the Apple iTunes API
 * using PlayVoid's discovery seeds (or a specific PlayVoid ?track=<id>), saves them into
 * public/tracks/, and hydrates data/week1-episodes.json.
 *
 * Usage:
 *   npm run fetch-track -- --episode day-01
 *   npm run fetch-track -- --episode day-01 --track-id 1440857781
 *   npm run fetch-track -- --episode day-01 --term "shoegaze dream pop"
 *   npm run fetch-track -- --all
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DATA_PATH = path.join(ROOT, 'data', 'week1-episodes.json');
const TRACKS_DIR = path.join(ROOT, 'public', 'tracks');

fs.mkdirSync(TRACKS_DIR, { recursive: true });

const MOOD_SEEDS = {
  indie: ['shoegaze', 'bedroom indie', 'dream pop', 'velvet echoes', 'hollow lantern', 'post punk'],
  lofi: ['lofi chillhop', 'rainy beats', 'ambient lofi', 'midnight study beats', 'jazzhop'],
  chill: ['slow indie acoustic', 'late night folk', 'mellow ballad', 'soft piano vocal'],
  party: ['underground tech house', 'uk garage club', 'bass house', 'berlin techno', 'french house'],
  mix: ['solstice', 'undertow', 'mirage', 'city pop', 'cinder', 'harbor'],
};

const COUNTRY_SEEDS = {
  jp: ['city pop', 'japanese indie', 'shibuya kei', 'tokyo lo-fi'],
  kr: ['korean indie', 'hongdae indie', 'k-indie r&b', 'seoul lofi'],
  tr: ['türkçe indie', 'anadolu rock', 'türkçe shoegaze', 'türkçe alternatif'],
  de: ['berlin techno', 'german indie', 'deutsch indie rock'],
  fr: ['french house', 'french indie pop', 'nouvelle scène'],
  br: ['bossa lofi', 'indie brasileiro', 'nova mpb'],
};

function parseArgs(argv) {
  const args = {};
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--all') args.all = true;
    else if (a === '--episode') args.episode = argv[++i];
    else if (a === '--track-id') args.trackId = argv[++i];
    else if (a === '--term') args.term = argv[++i];
  }
  return args;
}

async function downloadFile(url, destPath) {
  const res = await fetch(url, { headers: { 'User-Agent': 'PlayVoidVideoEngine/1.0' } });
  if (!res.ok) throw new Error(`Failed download ${url}: ${res.status}`);
  const buf = Buffer.from(await res.arrayBuffer());
  fs.writeFileSync(destPath, buf);
}

async function pickTrack(episode, opts = {}) {
  if (opts.trackId) {
    const url = `https://itunes.apple.com/lookup?id=${encodeURIComponent(opts.trackId)}&entity=song`;
    const res = await fetch(url);
    const data = await res.json();
    const hit = (data.results || []).find((t) => t.previewUrl && t.artworkUrl100);
    if (!hit) throw new Error(`Track ID ${opts.trackId} has no previewUrl`);
    return hit;
  }

  const country = (episode.countryCode || 'us').toLowerCase();
  const seedPool = opts.term
    ? [opts.term]
    : [...(COUNTRY_SEEDS[country] || []), ...(MOOD_SEEDS[episode.mood] || MOOD_SEEDS.mix)];
  const shuffled = [...seedPool].sort(() => Math.random() - 0.5);
  const countriesToTry = country === 'us' ? ['us'] : [country, 'us'];

  let valid = [];
  for (const store of countriesToTry) {
    for (const term of shuffled) {
      const searchUrl = `https://itunes.apple.com/search?term=${encodeURIComponent(
        term
      )}&media=music&entity=song&limit=100&country=${store}`;
      const res = await fetch(searchUrl);
      if (!res.ok) continue;
      const data = await res.json();
      valid = (data.results || []).filter(
        (t) => t.previewUrl && t.artworkUrl100 && t.trackName && t.artistName
      );
      if (valid.length > 0) break;
    }
    if (valid.length > 0) break;
  }

  if (valid.length === 0) throw new Error(`No playable tracks returned for ${episode.id} (${country})`);

  // Depth 4-5 picks from the deeper tail of iTunes results (rarer / less mainstream)
  const depth = episode.depth || 4;
  const startIdx = depth >= 4 ? Math.floor(valid.length * 0.45) : Math.floor(valid.length * 0.15);
  const slice = valid.slice(startIdx);
  return slice[Math.floor(Math.random() * slice.length)] || valid[0];
}

async function hydrateEpisode(episode, opts = {}) {
  console.log(`\n🔍 Fetching track for ${episode.id} (${episode.countryLabel} · ${episode.mood} · Depth ${episode.depth})...`);
  const track = await pickTrack(episode, opts);

  const highResArt = track.artworkUrl100.replace(/100x100bb/i, '600x600bb');
  const artFile = `${episode.id}.jpg`;
  const audioFile = `${episode.id}.m4a`;

  await downloadFile(highResArt, path.join(TRACKS_DIR, artFile));
  await downloadFile(track.previewUrl, path.join(TRACKS_DIR, audioFile));

  episode.trackName = track.trackName;
  episode.artistName = track.artistName;
  episode.genre = track.primaryGenreName || episode.genre || 'Indie';
  episode.artworkUrl = `tracks/${artFile}`;
  episode.audioSrc = `tracks/${audioFile}`;

  console.log(`✅ Locked: "${track.trackName}" by ${track.artistName} (${episode.genre})`);
  console.log(`   Mystery URL: https://www.playvoid.live/?track=${track.trackId}`);
  console.log(`   Saved -> public/tracks/${artFile} & public/tracks/${audioFile}`);
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const episodes = JSON.parse(fs.readFileSync(DATA_PATH, 'utf8'));

  if (!args.all && !args.episode) {
    console.error('Usage: npm run fetch-track -- --episode day-01 [--track-id <id>] [--term "..."] | --all');
    process.exit(1);
  }

  const targets = args.all ? episodes : episodes.filter((e) => e.id === args.episode);
  if (targets.length === 0) {
    console.error(`Episode "${args.episode}" not found in data/week1-episodes.json`);
    process.exit(1);
  }

  for (const ep of targets) {
    await hydrateEpisode(ep, args);
  }

  fs.writeFileSync(DATA_PATH, JSON.stringify(episodes, null, 2) + '\n', 'utf8');
  console.log(`\n💾 Updated ${path.relative(ROOT, DATA_PATH)}`);
}

main().catch((err) => {
  console.error('❌ fetch-track failed:', err.message);
  process.exit(1);
});
