import puppeteer from 'puppeteer-core';

const EDGE =
  process.env.EDGE || 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const BASE = process.env.BASE || 'http://127.0.0.1:5180/';
const browser = await puppeteer.launch({
  executablePath: EDGE,
  headless: true,
  args: ['--no-sandbox', '--disable-gpu'],
});

let failures = 0;
const report = (ok, message) => {
  if (!ok) failures++;
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${message}`);
};

for (const [width, height] of [
  [1440, 900],
  [1366, 768],
  [1180, 800],
  [1024, 768],
  [900, 700],
]) {
  const page = await browser.newPage();
  await page.setViewport({ width, height });
  await page.goto(`${BASE}#about`, { waitUntil: 'networkidle0' });
  await page.reload({ waitUntil: 'networkidle0' });
  await page.evaluate(() => document.fonts.ready);
  await new Promise((resolve) => setTimeout(resolve, 200));

  const layout = await page.evaluate(() => {
    const win = document.querySelector('.win').getBoundingClientRect();
    const taskbar = document.querySelector('.taskbar').getBoundingClientRect();
    const left = document.querySelector('.rail--left').getBoundingClientRect();
    const right = document.querySelector('.rail--right').getBoundingClientRect();
    const body = document.querySelector('.win__body');
    const clipped = [...document.querySelectorAll('.rail .icon-btn')].filter((el) => {
      const r = el.getBoundingClientRect();
      return r.left < 0 || r.right > innerWidth || r.bottom > taskbar.top;
    }).length;
    return {
      doc: [document.documentElement.scrollWidth, document.documentElement.clientWidth],
      footerTop: Math.round(taskbar.top),
      window: [Math.round(win.left), Math.round(win.top), Math.round(win.right), Math.round(win.bottom)],
      clearOfRails: left.right <= win.left + 0.5 && win.right <= right.left + 0.5,
      aboveTaskbar: win.bottom <= taskbar.top + 0.5,
      clippedRailItems: clipped,
      bodyOverflowX: body.scrollWidth > body.clientWidth + 1,
      bodyScroll: [body.clientHeight, body.scrollHeight],
      fonts: [
        document.fonts.check('400 40px "Rubik Wet Paint"'),
        document.fonts.check('700 14px "Shantell Sans"'),
        document.fonts.check('700 20px Caveat'),
      ],
    };
  });

  const label = `${width}x${height}`;
  report(layout.doc[0] <= layout.doc[1], `${label}: no page overflow (${layout.doc.join('/')})`);
  report(layout.clearOfRails, `${label}: window clears both icon rails`);
  report(layout.aboveTaskbar, `${label}: window stays above taskbar (${layout.window[3]} <= ${layout.footerTop})`);
  report(layout.clippedRailItems === 0, `${label}: all folder icons visible`);
  report(!layout.bodyOverflowX, `${label}: no horizontal overflow inside window`);
  report(layout.fonts.every(Boolean), `${label}: Rubik Wet Paint / Shantell Sans / Caveat loaded`);

  const collisions = await page.evaluate(() => {
    const textRect = (el) => {
      const range = document.createRange();
      range.selectNodeContents(el);
      return range.getBoundingClientRect();
    };
    const overlap = (a, b) =>
      Math.min(a.right, b.right) - Math.max(a.left, b.left) > 1 &&
      Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 1;
    const found = [];
    for (const row of document.querySelectorAll('.edu, .exp__head')) {
      const items = [...row.children];
      for (let i = 0; i < items.length; i++) {
        for (let j = i + 1; j < items.length; j++) {
          if (overlap(textRect(items[i]), textRect(items[j]))) {
            found.push(`${items[i].className} × ${items[j].className}`);
          }
        }
      }
    }
    return found;
  });
  report(
    collisions.length === 0,
    `${label}: education and experience text does not overlap${collisions.length ? ` — ${collisions.join(', ')}` : ''}`,
  );

  for (const id of ['about', 'projects', 'stack', 'contact', 'cv']) {
    await page.goto(`${BASE}#${id}`, { waitUntil: 'networkidle0' });
    await page.reload({ waitUntil: 'networkidle0' });
    await page.evaluate(() => document.fonts.ready);
    const scroll = await page.evaluate(() => {
      const body = document.querySelector('.win__body');
      return [body.clientHeight, body.scrollHeight];
    });
    if (width === 1440) report(scroll[1] <= scroll[0], `${label} #${id}: fits without inner scroll (${scroll.join('/')})`);
  }

  await page.goto(`${BASE}#projects`, { waitUntil: 'networkidle0' });
  await page.reload({ waitUntil: 'networkidle0' });
  await page.click('.pcard:first-of-type .pcard__hit');
  await page.waitForSelector('.case');
  await new Promise((resolve) => setTimeout(resolve, 300));
  const modal = await page.evaluate(() => {
    const rect = document.querySelector('.case').getBoundingClientRect();
    const taskbar = document.querySelector('.taskbar').getBoundingClientRect();
    const body = document.querySelector('.case__body');
    return {
      top: Math.round(rect.top),
      bottom: Math.round(rect.bottom),
      left: Math.round(rect.left),
      right: Math.round(rect.right),
      taskbarTop: Math.round(taskbar.top),
      viewport: [innerWidth, innerHeight],
      bodyOverflowX: body.scrollWidth > body.clientWidth + 1,
    };
  });
  report(
    modal.top >= 0 && modal.bottom <= modal.taskbarTop - 8,
    `${label}: case fits above taskbar with a clear gap (${modal.top}…${modal.bottom} < ${modal.taskbarTop})`,
  );
  report(
    modal.left >= 0 && modal.right <= modal.viewport[0] && !modal.bodyOverflowX,
    `${label}: case stays inside the viewport without horizontal overflow`,
  );
  await page.close();
}

for (const [width, height] of [
  [768, 1024],
  [390, 844],
  [360, 740],
]) {
  const page = await browser.newPage();
  await page.setViewport({ width, height, isMobile: true, hasTouch: true });
  await page.goto(BASE, { waitUntil: 'networkidle0' });
  await page.evaluate(() => document.fonts.ready);
  await new Promise((resolve) => setTimeout(resolve, 200));
  const layout = await page.evaluate(() => {
    const nav = document.querySelector('.mnav');
    const clipped = [...document.querySelectorAll('.mnav a, .mhead button, .mhero .btn, .mcard h1, .mcard h2')].filter((el) => {
      const r = el.getBoundingClientRect();
      return r.width > 0 && (r.left < -1 || r.right > innerWidth + 1);
    }).map((el) => el.textContent?.trim().slice(0, 30));
    const names = [...document.querySelectorAll('button, a')].filter((el) => {
      if (el.closest('[aria-hidden="true"]')) return false;
      return !(el.getAttribute('aria-label') || el.textContent?.trim());
    }).length;
    const imgsWithoutAlt = [...document.images].filter((img) => !img.hasAttribute('alt')).length;
    return {
      doc: [document.documentElement.scrollWidth, document.documentElement.clientWidth],
      nav: [nav.scrollWidth, nav.clientWidth],
      clipped,
      names,
      imgsWithoutAlt,
      fonts: [
        document.fonts.check('400 32px "Rubik Wet Paint"'),
        document.fonts.check('700 14px "Shantell Sans"'),
        document.fonts.check('700 18px Caveat'),
      ],
    };
  });
  const label = `${width}x${height}`;
  report(layout.doc[0] <= layout.doc[1], `${label}: no page overflow (${layout.doc.join('/')})`);
  report(layout.nav[0] <= layout.nav[1] + 1, `${label}: nav fits without hidden items (${layout.nav.join('/')})`);
  report(layout.clipped.length === 0, `${label}: no clipped navigation / buttons / headings${layout.clipped.length ? ` — ${layout.clipped.join(', ')}` : ''}`);
  report(layout.names === 0, `${label}: all buttons and links have names`);
  report(layout.imgsWithoutAlt === 0, `${label}: all images have alt attributes`);
  report(layout.fonts.every(Boolean), `${label}: all three font families loaded`);

  await page.evaluate(() => {
    document.querySelector('#projects')?.scrollIntoView({ block: 'start' });
  });
  await new Promise((resolve) => setTimeout(resolve, 150));
  await page.click('.pcard:first-of-type .pcard__hit');
  await page.waitForSelector('.case');
  await new Promise((resolve) => setTimeout(resolve, 300));
  const modal = await page.evaluate(() => {
    const rect = document.querySelector('.case').getBoundingClientRect();
    const body = document.querySelector('.case__body');
    return {
      top: Math.round(rect.top),
      bottom: Math.round(rect.bottom),
      left: Math.round(rect.left),
      right: Math.round(rect.right),
      viewport: [innerWidth, innerHeight],
      bodyOverflowX: body.scrollWidth > body.clientWidth + 1,
    };
  });
  report(
    modal.top >= 8 && modal.bottom <= modal.viewport[1] - 8,
    `${label}: case fits inside the mobile viewport (${modal.top}…${modal.bottom} of ${modal.viewport[1]})`,
  );
  report(
    modal.left >= 0 && modal.right <= modal.viewport[0] && !modal.bodyOverflowX,
    `${label}: case does not overflow mobile horizontally`,
  );
  await page.close();
}

await browser.close();
console.log(failures === 0 ? '\nAUDIT PASSED' : `\nAUDIT FAILED: ${failures}`);
process.exit(failures === 0 ? 0 : 1);
