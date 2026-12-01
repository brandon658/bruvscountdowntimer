// Usage: node screenshot.mjs <url> [label] [width] [height]
// Uses the locally installed Google Chrome in headless mode.
import { execFileSync } from 'node:child_process';
import { mkdirSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const [url = 'http://localhost:3000', label, w = '1440', h = '900'] = process.argv.slice(2);
const dir = join(fileURLToPath(new URL('.', import.meta.url)), 'temporary screenshots');
mkdirSync(dir, { recursive: true });
const n = readdirSync(dir).map(f => parseInt(f.match(/^screenshot-(\d+)/)?.[1] ?? 0)).reduce((a, b) => Math.max(a, b), 0) + 1;
const out = join(dir, `screenshot-${n}${label ? '-' + label : ''}.png`);
execFileSync('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', [
  '--headless=new', '--disable-gpu', '--hide-scrollbars', `--window-size=${w},${h}`,
  '--virtual-time-budget=4000', `--screenshot=${out}`, url,
], { stdio: 'ignore' });
console.log(out);
