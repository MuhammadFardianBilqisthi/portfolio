// Membuat ulang favicon.svg, og-image.png, apple-touch-icon.png, dan cv.pdf contoh dari data di src/data/profile.js.
// Memakai Google Chrome yang terpasang di komputer. Jalankan: npm run generate:assets
import { existsSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';
import { profile } from '../src/data/profile.js';

const templates = fileURLToPath(new URL('./templates', import.meta.url));
const publicDir = fileURLToPath(new URL('../public', import.meta.url));
const query = (params) => new URLSearchParams(params).toString();

writeFileSync(
  `${publicDir}/favicon.svg`,
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="16" fill="#c9431a"/><text x="32" y="43" font-family="Arial, sans-serif" font-size="30" font-weight="700" fill="#fff" text-anchor="middle">${profile.initials}</text></svg>\n`
);
console.log('✓ public/favicon.svg');

const browser = await chromium.launch({ channel: 'chrome' });
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });

await page.goto(`file://${templates}/og.html?${query({ name: profile.name, role: profile.role, availability: profile.availability })}`, { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: `${publicDir}/og-image.png` });
console.log('✓ public/og-image.png');

await page.setViewportSize({ width: 180, height: 180 });
await page.goto(`file://${templates}/icon.html?${query({ i: profile.initials })}`);
await page.screenshot({ path: `${publicDir}/apple-touch-icon.png` });
console.log('✓ public/apple-touch-icon.png');

// CV contoh hanya dibuat jika belum ada, agar CV asli tidak tertimpa
if (!existsSync(`${publicDir}/cv.pdf`)) {
  await page.goto(`file://${templates}/cv.html`);
  await page.pdf({ path: `${publicDir}/cv.pdf`, format: 'A4' });
  console.log('✓ public/cv.pdf (contoh)');
}

await browser.close();
