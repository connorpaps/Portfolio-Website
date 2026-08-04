import { chromium } from 'playwright';
import fs from 'node:fs/promises';
import path from 'node:path';

const root = process.cwd();
const out = path.join(root, 'docs', 'final-comparison');
const chromePath = process.env.CHROME_PATH || 'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe';
await fs.mkdir(out, { recursive: true });

const targets = [
  ['reference', 'https://joshglucas.com/'],
  ['local', 'http://127.0.0.1:5173/'],
];
const viewports = [
  ['desktop', 1440, 900],
  ['mobile', 390, 844],
];

const browser = await chromium.launch({ headless: true, executablePath: chromePath });
const report = {};
try {
  for (const [targetName, url] of targets) {
    for (const [viewportName, width, height] of viewports) {
      const key = `${targetName}-${viewportName}`;
      const videoDir = path.join(out, 'video');
      await fs.mkdir(videoDir, { recursive: true });
      const context = await browser.newContext({
        viewport: { width, height },
        deviceScaleFactor: 1,
        reducedMotion: 'no-preference',
        recordVideo: { dir: videoDir, size: { width, height } },
      });
      const page = await context.newPage();
      const consoleErrors = [];
      page.on('console', (message) => { if (message.type() === 'error') consoleErrors.push(message.text()); });
      page.on('pageerror', (error) => consoleErrors.push(error.message));
      await page.goto(url, { waitUntil: 'networkidle', timeout: 30000 });
      await page.waitForTimeout(1300);
      await page.screenshot({ path: path.join(out, `${key}-open.png`), fullPage: true });
      const initial = await page.evaluate(() => {
        const manifesto = document.querySelector('.manifesto');
        const marquee = document.querySelector('.marquee');
        const card = document.querySelector('.work-card') || [...document.querySelectorAll('a')].find((a) => /search labs/i.test(a.textContent));
        const box = (element) => element ? element.getBoundingClientRect().toJSON() : null;
        return {
          title: document.title,
          scrollHeight: document.body.scrollHeight,
          overflow: document.documentElement.scrollWidth > window.innerWidth,
          manifesto: box(manifesto),
          marquee: box(marquee),
          firstCard: box(card),
          bodyBackground: getComputedStyle(document.body).backgroundColor,
        };
      });
      const card = page.locator('.work-card').first();
      const referenceCard = page.locator('a').filter({ hasText: /search labs/i }).first();
      const hoverTarget = (await card.count()) ? card : referenceCard;
      if (await hoverTarget.count()) {
        const hoverBox = await hoverTarget.boundingBox();
        if (hoverBox) {
          await page.mouse.move(hoverBox.x + hoverBox.width * 0.15, hoverBox.y + hoverBox.height * 0.25);
          await page.waitForTimeout(450);
          await page.mouse.move(hoverBox.x + hoverBox.width * 0.86, hoverBox.y + hoverBox.height * 0.72, { steps: 18 });
          await page.waitForTimeout(1250);
        }
      }
      await page.screenshot({ path: path.join(out, `${key}-hover.png`), fullPage: false });
      const hover = await page.evaluate(() => {
        const card = document.querySelector('.work-card') || [...document.querySelectorAll('a')].find((a) => /search labs/i.test(a.textContent));
        if (!card) return null;
        const style = getComputedStyle(card);
        const media = card.querySelector('.media-art, img, video, canvas');
        return { transform: style.transform, transition: style.transition, background: style.background, mediaTransform: media ? getComputedStyle(media).transform : null, mediaFilter: media ? getComputedStyle(media).filter : null };
      });
      const videoPath = await page.video()?.path();
      await context.close();
      const finalVideo = path.join(videoDir, `${key}-open-hover.webm`);
      if (videoPath) await fs.copyFile(videoPath, finalVideo);
      report[key] = { url, viewport: { width, height }, initial, hover, consoleErrors, video: finalVideo };
    }
  }
} finally {
  await browser.close();
}
await fs.writeFile(path.join(out, 'summary.json'), JSON.stringify(report, null, 2));
console.log(JSON.stringify(report, null, 2));
