// scripts/prune-r2-media-from-dist.mjs
// Removes dist/media after vite build so Vercel serves /media/:path* directly
// from Cloudflare R2 (via vercel.json rewrite) while keeping public/media intact for local dev.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distMediaDir = path.resolve(__dirname, '..', 'dist', 'media');

if (fs.existsSync(distMediaDir)) {
  fs.rmSync(distMediaDir, { recursive: true, force: true });
  console.log('[prune-r2] Removed dist/media — Vercel will serve /media/* from Cloudflare R2.');
}
