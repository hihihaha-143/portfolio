import fs from 'node:fs';
import path from 'node:path';
import puppeteer from 'puppeteer-core';

const EDGE =
  process.env.EDGE || 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const BASE = process.env.BASE || 'http://127.0.0.1:5180/';
const out = path.resolve('design', 'evidence');

fs.mkdirSync(out, { recursive: true });

const browser = await puppeteer.launch({
  executablePath: EDGE,
  headless: true,
  args: ['--no-sandbox', '--disable-gpu', '--hide-scrollbars', '--font-render-hinting=none'],
});

const settle = async (page) => {
  await page.evaluate(() => document.fonts.ready);
  await new Promise((resolve) => setTimeout(resolve, 350));
};

const warmImages = async (page) => {
  await page.evaluate(async () => {
    const images = [...document.images];
    images.forEach((img) => {
      img.loading = 'eager';
    });
    await Promise.all(
      images.map((img) =>
        img.complete
          ? Promise.resolve()
          : new Promise((resolve) => {
              img.addEventListener('load', resolve, { once: true });
              img.addEventListener('error', resolve, { once: true });
            }),
      ),
    );
    window.scrollTo(0, 0);
  });
  await new Promise((resolve) => setTimeout(resolve, 200));
};

const open = async (width, height, mobile = false) => {
  const page = await browser.newPage();
  await page.setViewport({
    width,
    height,
    deviceScaleFactor: mobile ? 2 : 1,
    isMobile: mobile,
    hasTouch: mobile,
  });
  return page;
};

const errors = [];

for (const id of ['about', 'projects', 'stack', 'contact', 'cv']) {
  const page = await open(1440, 900);
  page.on('pageerror', (error) => errors.push(`${id}: ${error}`));
  await page.goto(`${BASE}#${id}`, { waitUntil: 'networkidle0' });
  await page.reload({ waitUntil: 'networkidle0' });
  await settle(page);
  await page.screenshot({ path: path.join(out, `desktop-${id}.png`) });
  await page.close();
}

{
  const page = await open(1440, 900);
  await page.goto(`${BASE}#projects`, { waitUntil: 'networkidle0' });
  await page.reload({ waitUntil: 'networkidle0' });
  await settle(page);
  await page.click('.pcard:first-of-type .pcard__hit');
  await page.waitForSelector('.case');
  await settle(page);
  await page.screenshot({ path: path.join(out, 'desktop-case.png') });
  await page.close();
}

for (const [width, height, name] of [
  [768, 1024, 'tablet'],
  [390, 844, 'mobile'],
]) {
  const page = await open(width, height, true);
  page.on('pageerror', (error) => errors.push(`${name}: ${error}`));
  await page.goto(BASE, { waitUntil: 'networkidle0' });
  await settle(page);
  await warmImages(page);
  await page.screenshot({ path: path.join(out, `${name}-top.png`) });
  await page.screenshot({ path: path.join(out, `${name}-full.png`), fullPage: true });
  await page.evaluate(() =>
    document.querySelector('#projects')?.scrollIntoView({ block: 'start' }),
  );
  await new Promise((resolve) => setTimeout(resolve, 300));
  await page.screenshot({ path: path.join(out, `${name}-projects.png`) });
  const widths = await page.evaluate(() => ({
    scroll: document.documentElement.scrollWidth,
    client: document.documentElement.clientWidth,
  }));
  console.log(`${name} widths`, widths);
  await page.close();
}

{
  const page = await open(390, 844, true);
  await page.goto(BASE, { waitUntil: 'networkidle0' });
  await settle(page);
  await page.evaluate(() =>
    document.querySelector('#projects')?.scrollIntoView({ block: 'start' }),
  );
  await new Promise((resolve) => setTimeout(resolve, 200));
  await page.click('.pcard:first-of-type .pcard__hit');
  await page.waitForSelector('.case');
  await settle(page);
  await page.screenshot({ path: path.join(out, 'mobile-case.png') });
  await page.close();
}

await browser.close();
console.log(errors.length === 0 ? 'No page errors' : errors.join('\n'));
