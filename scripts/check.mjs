import puppeteer from 'puppeteer-core';

const EDGE =
  process.env.EDGE || 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const BASE = process.env.BASE || 'http://127.0.0.1:5180/';

const results = [];
const check = (name, ok, extra = '') => {
  results.push({ name, ok, extra });
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${extra ? ` — ${extra}` : ''}`);
};

const browser = await puppeteer.launch({
  executablePath: EDGE,
  headless: true,
  args: ['--no-sandbox'],
});
const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 900 });
const errors = [];
page.on('console', (msg) => {
  if (msg.type() === 'error') errors.push(msg.text());
});
page.on('pageerror', (error) => errors.push(String(error)));

await page.goto(BASE, { waitUntil: 'networkidle0' });

check('about window opens by default', Boolean(await page.$('.win--about')));

await page.click('.win--about .win__ctrls .wbtn:last-child');
await new Promise((resolve) => setTimeout(resolve, 200));
check('close button closes the window', !(await page.$('.win')));

await page.click('.rail--left .icon-btn:nth-child(2)');
await page.waitForSelector('.win--projects');
check('projects icon opens the projects window', Boolean(await page.$('.win--projects')));

await page.click('.pcard:first-of-type .pcard__hit');
await page.waitForSelector('.case');
check('project card opens the case', Boolean(await page.$('.case')));

await page.keyboard.press('Escape');
await new Promise((resolve) => setTimeout(resolve, 200));
check('escape closes the case', !(await page.$('.case')));
check(
  'focus returns to the project card after closing the case',
  await page.evaluate(
    () => document.activeElement === document.querySelector('.pcard:first-of-type .pcard__hit'),
  ),
);

await page.click('.lang button:last-child');
await new Promise((resolve) => setTimeout(resolve, 200));
const lang = await page.evaluate(() => document.documentElement.lang);
check('language switch sets html lang', lang === 'en', lang);
const title = await page.$eval('.sec-title', (el) => el.textContent?.trim());
check('english content renders', title === 'projects', String(title));

const bar = await page.$('.win--projects .win__bar');
const box = await bar.boundingBox();
await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
await page.mouse.down();
await page.mouse.move(box.x + box.width / 2 + 60, box.y + box.height / 2 + 40, { steps: 8 });
await page.mouse.up();
const dx = await page.$eval('.win--projects', (el) => el.style.getPropertyValue('--dx'));
check('window can be dragged', dx !== '0px', dx || 'no offset');

const overflow = await page.evaluate(() => ({
  scroll: document.documentElement.scrollWidth,
  client: document.documentElement.clientWidth,
}));
check('no horizontal overflow', overflow.scroll <= overflow.client, JSON.stringify(overflow));

check('no console errors', errors.length === 0, errors.slice(0, 3).join(' | '));

await browser.close();

const failed = results.filter((result) => !result.ok);
console.log(`\n${results.length - failed.length}/${results.length} checks passed`);
process.exit(failed.length === 0 ? 0 : 1);
