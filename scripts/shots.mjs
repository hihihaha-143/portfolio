import fs from 'node:fs';
import puppeteer from 'puppeteer-core';

const EDGE =
  process.env.EDGE || 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const BASE = process.env.BASE || 'http://127.0.0.1:5180/';

fs.mkdirSync('shots', { recursive: true });

const browser = await puppeteer.launch({
  executablePath: EDGE,
  headless: true,
  args: ['--no-sandbox', '--disable-gpu', '--hide-scrollbars'],
});

const openPage = async (width = 1440, height = 900, mobile = false) => {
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

const settle = async (page) => {
  await page.evaluate(() => document.fonts.ready);
  await new Promise((resolve) => setTimeout(resolve, 300));
};

for (const id of ['about', 'projects', 'stack', 'contact', 'cv']) {
  const page = await openPage();
  await page.goto(`${BASE}#${id}`, { waitUntil: 'networkidle0' });
  await page.reload({ waitUntil: 'networkidle0' });
  await settle(page);
  await page.screenshot({ path: `shots/desktop-${id}.png` });
  await page.close();
}

{
  const page = await openPage();
  await page.goto(`${BASE}#projects`, { waitUntil: 'networkidle0' });
  await page.reload({ waitUntil: 'networkidle0' });
  await settle(page);
  await page.click('.pcard:first-of-type .pcard__hit');
  await page.waitForSelector('.case');
  await new Promise((resolve) => setTimeout(resolve, 350));
  await page.screenshot({ path: 'shots/desktop-case.png' });
  await page.close();
}

{
  const page = await openPage();
  await page.goto(`${BASE}#projects`, { waitUntil: 'networkidle0' });
  await page.evaluate(() => window.localStorage.setItem('susa-lang', 'en'));
  await page.reload({ waitUntil: 'networkidle0' });
  await settle(page);
  await page.screenshot({ path: 'shots/desktop-projects-en.png' });
  await page.evaluate(() => window.localStorage.setItem('susa-lang', 'ru'));
  await page.close();
}

{
  const page = await openPage(390, 844, true);
  await page.goto(BASE, { waitUntil: 'networkidle0' });
  await settle(page);
  await page.evaluate(() =>
    document.querySelector('.projects')?.scrollIntoView({ block: 'start' }),
  );
  await new Promise((resolve) => setTimeout(resolve, 350));
  await page.screenshot({ path: 'shots/mobile-projects.png' });
  await page.close();
}

{
  const page = await openPage(390, 844, true);
  await page.goto(BASE, { waitUntil: 'networkidle0' });
  await settle(page);
  await page.screenshot({ path: 'shots/mobile-top.png' });
  await page.screenshot({ path: 'shots/mobile-full.png', fullPage: true });
  const width = await page.evaluate(() => ({
    scroll: document.documentElement.scrollWidth,
    client: document.documentElement.clientWidth,
  }));
  console.log('mobile widths', width);
  await page.close();
}

await browser.close();
console.log('done');
