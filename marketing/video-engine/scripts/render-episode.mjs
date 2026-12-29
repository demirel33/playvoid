#!/usr/bin/env node
/**
 * Renders one or all PlayVoid 9:16 vertical episodes (1080x1920, 30fps, H.264 MP4)
 * from data/week1-episodes.json into out/<episode-id>.mp4.
 *
 * Usage:
 *   npm run render:episode -- day-01
 *   npm run render:episode -- day-01 --safe-zones
 *   npm run render:all
 */
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DATA_PATH = path.join(ROOT, 'data', 'week1-episodes.json');
const OUT_DIR = path.join(ROOT, 'out');

fs.mkdirSync(OUT_DIR, { recursive: true });

function detectChrome() {
  const candidates = [
    process.env.REMOTION_CHROME_EXECUTABLE,
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  ].filter(Boolean);
  return candidates.find((p) => fs.existsSync(p));
}

function renderOne(episode, showSafeZones) {
  const props = { ...episode, showSafeZones };
  const propsFile = path.join(OUT_DIR, `.${episode.id}.props.json`);
  const outFile = path.join(OUT_DIR, `${episode.id}.mp4`);
  fs.writeFileSync(propsFile, JSON.stringify(props, null, 2), 'utf8');

  const chromePath = detectChrome();
  const cmdArgs = [
    'remotion',
    'render',
    'src/index.ts',
    'PlayVoidShort',
    outFile,
    `--props=${propsFile}`,
    `--concurrency=${process.env.REMOTION_CONCURRENCY || '4'}`,
  ];
  if (chromePath) {
    cmdArgs.push(`--browser-executable=${chromePath}`);
  }

  console.log(`\n🎬 Rendering ${episode.id} (${episode.variant}, ${episode.durationSec}s) -> out/${episode.id}.mp4`);
  const result = spawnSync('npx', cmdArgs, {
    cwd: ROOT,
    stdio: 'inherit',
    env: process.env,
  });

  try {
    fs.unlinkSync(propsFile);
  } catch (_) {
    /* ignore cleanup error */
  }

  if (result.status !== 0) {
    throw new Error(`Remotion render failed for ${episode.id} (exit ${result.status})`);
  }
  console.log(`✅ Finished: ${outFile}`);
}

function main() {
  const rawArgs = process.argv.slice(2);
  const renderAll = rawArgs.includes('--all');
  const showSafeZones = rawArgs.includes('--safe-zones');
  const targetId = rawArgs.find((a) => !a.startsWith('--'));

  const episodes = JSON.parse(fs.readFileSync(DATA_PATH, 'utf8'));

  if (!renderAll && !targetId) {
    console.error('Usage: npm run render:episode -- <day-01..day-07> [--safe-zones] | --all');
    process.exit(1);
  }

  const list = renderAll ? episodes : episodes.filter((e) => e.id === targetId);
  if (list.length === 0) {
    console.error(`Episode "${targetId}" not found in data/week1-episodes.json`);
    process.exit(1);
  }

  for (const ep of list) {
    renderOne(ep, showSafeZones);
  }
}

main();
