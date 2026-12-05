import fs from 'node:fs';
import puppeteer from 'puppeteer-core';

const EDGE =
  process.env.EDGE || 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const BASE = process.env.BASE || 'http://127.0.0.1:5180/';

const browser = await puppeteer.launch({
  executablePath: EDGE,
  headless: true,
  args: ['--no-sandbox', '--disable-gpu'],
});

const page = await browser.newPage();
await page.goto(`${BASE}cv.html`, { waitUntil: 'networkidle0' });
await page.evaluate(() => document.fonts.ready);
await new Promise((resolve) => setTimeout(resolve, 300));

await page.pdf({
  path: 'public/cv.pdf',
  format: 'A4',
  printBackground: true,
  preferCSSPageSize: true,
});

await page.setViewport({ width: 820, height: 1160, deviceScaleFactor: 1.5 });
await page.screenshot({ path: 'shots/cv-preview.png', fullPage: true });
await page.screenshot({
  path: 'src/assets/cv-preview.webp',
  type: 'webp',
  quality: 84,
  fullPage: true,
});

await browser.close();

if (fs.existsSync('dist')) {
  fs.copyFileSync('public/cv.pdf', 'dist/cv.pdf');
}

console.log('cv.pdf + shots/cv-preview.png ready');
