// Re-encodes the source footage in "Hero video/" into web-sized files in public/media/.
// Run with: npm run media   (needs ffmpeg on PATH)
import { execFileSync } from 'node:child_process';
import { mkdirSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const SRC = 'Hero video';
const OUT = 'public/media';
mkdirSync(OUT, { recursive: true });

const files = readdirSync(SRC);
// Source names contain unusual characters, so match on their prefix.
const src = (prefix) => {
  const hit = files.find((f) => f.startsWith(prefix));
  if (!hit) throw new Error(`No source video starting with "${prefix}" in ${SRC}`);
  return join(SRC, hit);
};

const encode = (prefix, out, { width, crf, extra = [] }) => {
  const file = join(OUT, out);
  execFileSync('ffmpeg', [
    '-v', 'error', '-y', '-i', src(prefix),
    '-vf', `scale=${width}:-2`,
    '-c:v', 'libx264', '-preset', 'slow', '-crf', String(crf), '-pix_fmt', 'yuv420p',
    ...extra,
    '-an',
    '-movflags', '+faststart', file,
  ], { stdio: 'inherit' });
  console.log(`${out.padEnd(22)} ${(statSync(file).size / 1e6).toFixed(2)} MB`);
};

// Hero background loop: silent, small.
encode('Intsys Hero final', 'hero.mp4', { width: 1600, crf: 30 });
encode('Intsys Hero final', 'hero-mobile.mp4', { width: 854, crf: 30 });

// Scroll-scrubbed story: a keyframe every 4 frames so seeking is instant.
encode('Industrial_warehouse', 'story.mp4', { width: 1280, crf: 27, extra: ['-g', '4', '-bf', '0'] });
