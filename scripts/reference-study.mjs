import { chromium } from 'playwright';
import fs from 'node:fs/promises';
import path from 'node:path';

const root = process.cwd();
const output = path.join(root, 'docs', 'reference-study');
const chromePath = process.env.CHROME_PATH || 'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe';
await fs.mkdir(output, { recursive: true });

async function createBrowser() {
  return chromium.launch({ headless: true, executablePath: chromePath });
}

async function captureViewport(browser, name, url, width, height) {
  const videoDir = path.join(output, 'video');
  await fs.mkdir(videoDir, { recursive: true });
  const context = await browser.newContext({
    viewport: { width, height },
    deviceScaleFactor: 1,
    recordVideo: { dir: videoDir, size: { width, height } },
    reducedMotion: 'no-preference',
  });
  const page = await context.newPage();
  const consoleErrors = [];
  page.on('console', (message) => { if (message.type() === 'error') consoleErrors.push(message.text()); });
  page.on('pageerror', (error) => consoleErrors.push(error.message));
  const started = Date.now();
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.waitForTimeout(1600);
  await page.screenshot({ path: path.join(output, `${name}-open.png`), fullPage: true });

  const initial = await page.evaluate(() => {
    const pick = (selector) => {
      const element = document.querySelector(selector);
      if (!element) return null;
      const styles = getComputedStyle(element);
      return { selector, text: element.textContent?.trim().slice(0, 240), rect: element.getBoundingClientRect().toJSON(), fontFamily: styles.fontFamily, fontSize: styles.fontSize, lineHeight: styles.lineHeight, letterSpacing: styles.letterSpacing, color: styles.color, backgroundColor: styles.backgroundColor, transform: styles.transform, transition: styles.transition };
    };
    return { title: document.title, height: document.body.scrollHeight, selectors: ['header', 'h1', 'main', 'a'].map(pick), links: [...document.querySelectorAll('a')].map((a) => ({ text: a.textContent.trim(), href: a.href })) };
  });

  const candidates = await page.locator('a').evaluateAll((links) => links.filter((link) => /search labs|stadia|ai mode/i.test(link.textContent)).slice(0, 3).map((link) => ({ text: link.textContent.trim(), href: link.href, className: link.className })));
  const hoverStates = [];
  for (const candidate of candidates) {
    const locator = page.locator(`a[href="${candidate.href}"]`).first();
    if (await locator.count()) {
      await locator.hover();
      await page.waitForTimeout(650);
      const state = await locator.evaluate((element) => {
        const styles = getComputedStyle(element);
        const image = element.querySelector('img');
        const imageStyles = image ? getComputedStyle(image) : null;
        return { text: element.textContent.trim(), rect: element.getBoundingClientRect().toJSON(), transform: styles.transform, color: styles.color, opacity: styles.opacity, transition: styles.transition, imageTransform: imageStyles?.transform, imageFilter: imageStyles?.filter, imageOpacity: imageStyles?.opacity };
      });
      hoverStates.push(state);
      await page.screenshot({ path: path.join(output, `${name}-hover-${hoverStates.length}.png`), fullPage: false });
    }
  }
  await page.waitForTimeout(1800);
  const videoPath = await page.video()?.path();
  await context.close();
  if (videoPath) await fs.copyFile(videoPath, path.join(output, 'video', `${name}-open-hover.webm`));
  await fs.writeFile(path.join(output, `${name}-study.json`), JSON.stringify({ name, url, viewport: { width, height }, durationMs: Date.now() - started, initial, hoverStates, consoleErrors }, null, 2));
}

const browser = await createBrowser();
try {
  await captureViewport(browser, 'reference-desktop', 'https://joshglucas.com/', 1440, 900);
  await captureViewport(browser, 'reference-mobile', 'https://joshglucas.com/', 390, 844);
  await captureViewport(browser, 'reference-case-study-desktop', 'https://joshglucas.com/search-labs', 1440, 900);
  await captureViewport(browser, 'reference-case-study-mobile', 'https://joshglucas.com/search-labs', 390, 844);
} finally {
  await browser.close();
}
console.log(`Reference study written to ${output}`);
