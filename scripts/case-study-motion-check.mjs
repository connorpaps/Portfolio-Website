import { chromium } from 'playwright';
import fs from 'node:fs/promises';
import path from 'node:path';

const out = path.join(process.cwd(), 'docs', 'case-study-motion-check');
const videoDir = path.join(out, 'video');
await fs.mkdir(videoDir, { recursive: true });
const chromePath = process.env.CHROME_PATH || 'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe';
const routes = ['orbit-console', 'signal-notes', 'field-guide'];
const viewports = [['desktop', 1440, 900], ['mobile', 390, 844]];
const browser = await chromium.launch({ headless: true, executablePath: chromePath });
const summary = {};
try {
  for (const slug of routes) for (const [size, width, height] of viewports) {
    const context = await browser.newContext({ viewport: { width, height }, reducedMotion: 'no-preference', recordVideo: { dir: videoDir, size: { width, height } } });
    const page = await context.newPage();
    const errors = [];
    page.on('console', (message) => message.type() === 'error' && errors.push(message.text()));
    page.on('pageerror', (error) => errors.push(error.message));
    await page.goto(`http://127.0.0.1:5173/case-study/${slug}`, { waitUntil: 'networkidle' });
    await page.waitForTimeout(500);
    await page.screenshot({ path: path.join(out, `${slug}-${size}-open.png`), fullPage: false });
    const initial = await page.evaluate(() => ({ title: document.title, height: document.body.scrollHeight, overflow: document.documentElement.scrollWidth > innerWidth, sections: document.querySelectorAll('.reveal-section').length, revealed: document.querySelectorAll('.reveal-section.is-revealed').length, opacity: getComputedStyle(document.querySelector('.case-challenge')).opacity }));
    const states = [];
    for (let i = 0; i < 7; i++) {
      await page.evaluate((index) => window.scrollTo({ top: (document.body.scrollHeight - innerHeight) * (index / 6), behavior: 'instant' }), i);
      await page.waitForTimeout(650);
      states.push(await page.evaluate(() => ({ y: scrollY, revealed: document.querySelectorAll('.reveal-section.is-revealed').length, visibleProblems: [...document.querySelectorAll('.problem-list .stagger-item')].filter((item) => getComputedStyle(item).opacity !== '0').length, visiblePrinciples: [...document.querySelectorAll('.principle-grid .stagger-item')].filter((item) => getComputedStyle(item).opacity !== '0').length, mediaTransform: getComputedStyle(document.querySelector('.case-hero-media .media-art')).transform })));
    }
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
    const videoPath = await page.video()?.path();
    await context.close();
    if (videoPath) await fs.copyFile(videoPath, path.join(videoDir, `${slug}-${size}-scroll.webm`));
    summary[`${slug}-${size}`] = { initial, states, errors };
  }
} finally { await browser.close(); }
await fs.writeFile(path.join(out, 'summary.json'), JSON.stringify(summary, null, 2));
console.log(JSON.stringify(summary, null, 2));
