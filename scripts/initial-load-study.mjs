import { chromium } from 'playwright';
import fs from 'node:fs/promises';
import path from 'node:path';

const root = process.cwd();
const out = path.join(root, 'docs', 'initial-load-study');
const videoDir = path.join(out, 'video');
await fs.mkdir(videoDir, { recursive: true });
const chromePath = process.env.CHROME_PATH || 'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe';
const targets = [
  ['reference-search-labs', 'https://joshglucas.com/search-labs'],
  ['reference-stadia', 'https://joshglucas.com/stadia'],
  ['reference-ai-mode', 'https://joshglucas.com/ai-mode'],
  ['local-orbit-console', 'http://127.0.0.1:5173/case-study/orbit-console'],
  ['local-signal-notes', 'http://127.0.0.1:5173/case-study/signal-notes'],
  ['local-field-guide', 'http://127.0.0.1:5173/case-study/field-guide'],
];
const viewports = [['desktop', 1440, 900], ['mobile', 390, 844]];
const checkpoints = [0, 250, 500, 1000, 2000, 3500, 5000];
const browser = await chromium.launch({ headless: true, executablePath: chromePath });
const report = {};
try {
  for (const [name, url] of targets) for (const [size, width, height] of viewports) {
    const context = await browser.newContext({ viewport: { width, height }, reducedMotion: 'no-preference', recordVideo: { dir: videoDir, size: { width, height } } });
    const page = await context.newPage();
    const errors = [];
    page.on('console', (message) => message.type() === 'error' && errors.push(message.text()));
    page.on('pageerror', (error) => errors.push(error.message));
    await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 30000 });
    await page.evaluate(() => window.scrollTo(0, 0));
    const frames = [];
    const started = Date.now();
    for (const checkpoint of checkpoints) {
      await page.waitForTimeout(Math.max(0, checkpoint - (Date.now() - started)));
      const frame = await page.evaluate(() => {
        const pick = (selector) => {
          const element = document.querySelector(selector);
          if (!element) return null;
          const style = getComputedStyle(element);
          const rect = element.getBoundingClientRect();
          return { opacity: style.opacity, transform: style.transform, animationName: style.animationName, animationDuration: style.animationDuration, animationDelay: style.animationDelay, transition: style.transition, rect: { x: Math.round(rect.x), y: Math.round(rect.y), width: Math.round(rect.width), height: Math.round(rect.height) }, text: element.textContent.trim().slice(0, 100) };
        };
        return { elapsed: performance.now(), scrollY: window.scrollY, title: document.title, header: pick('header'), homeLink: pick('.case-header-home, header a'), intro: pick('.case-intro'), h1: pick('h1'), lede: pick('.case-lede'), meta: [...document.querySelectorAll('.case-meta-item, header p, header span')].slice(0, 8).map((element) => { const s = getComputedStyle(element); return { text: element.textContent.trim().slice(0, 80), opacity: s.opacity, transform: s.transform, animation: s.animationName }; }), hero: pick('.case-hero-media, main > div') };
      });
      await page.screenshot({ path: path.join(out, `${name}-${size}-${checkpoint}ms.png`), fullPage: false });
      frames.push(frame);
    }
    const videoPath = await page.video()?.path();
    await context.close();
    if (videoPath) await fs.copyFile(videoPath, path.join(videoDir, `${name}-${size}-5s.webm`));
    report[`${name}-${size}`] = { url, viewport: { width, height }, frames, errors };
  }
} finally { await browser.close(); }
await fs.writeFile(path.join(out, 'summary.json'), JSON.stringify(report, null, 2));
console.log(JSON.stringify(Object.fromEntries(Object.entries(report).map(([key, item]) => [key, { video: `docs/initial-load-study/video/${key}-5s.webm`, errors: item.errors, frames: item.frames.map((frame) => ({ elapsed: Math.round(frame.elapsed), scrollY: frame.scrollY, h1Opacity: frame.h1?.opacity, h1Transform: frame.h1?.transform, meta: frame.meta.map((entry) => entry.opacity), heroOpacity: frame.hero?.opacity })) }])), null, 2));
