import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const scratch = 'C:/Users/admin/.gemini/antigravity/brain/24a83627-f56a-423a-b510-fdfa747a09d1/scratch/rubber-hose-ui';

const uri = (abs, mime) => `data:${mime};base64,${readFileSync(abs).toString('base64')}`;
const fontUri = uri(join(scratch, 'fonts/patrick-hand.woff2'), 'font/woff2');
const paperUri = uri(join(scratch, 'gallery/paper.jpg'), 'image/jpeg');
const radioAwakeUri = uri(join(scratch, 'art/radio-0.webp'), 'image/webp');
const radioSleepUri = uri(join(scratch, 'art/radio-1.webp'), 'image/webp');

const src = readFileSync(join(root, 'src/theme.css'), 'utf8');
const built = src
  .replace('/* @@HOSE_FONT_URI@@ */', fontUri)
  .replace('/* @@HOSE_PAPER_URI@@ */', paperUri)
  .replace('/* @@HOSE_RADIO_AWAKE_URI@@ */', radioAwakeUri)
  .replace('/* @@HOSE_RADIO_SLEEP_URI@@ */', radioSleepUri);

writeFileSync(join(root, 'theme.css'), built, 'utf8');
console.log(`Built theme.css (${Math.round(built.length / 1024)} KB)`);
