import { chromium } from 'playwright';

const browser = await chromium.launch({ headless: true, executablePath: process.env.CHROME_PATH || 'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe' });
try {
  for (const reduced of [false, true]) {
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: reduced ? 'reduce' : 'no-preference' });
    const page = await context.newPage();
    const errors = [];
    page.on('console', (message) => message.type() === 'error' && errors.push(message.text()));
    page.on('pageerror', (error) => errors.push(error.message));
    await page.goto('http://127.0.0.1:5173/case-study/orbit-console', { waitUntil: 'domcontentloaded' });
    const frames = [];
    let previous = 0;
    for (const ms of [0, 250, 750, 1500, 2500, 5000]) {
      await page.waitForTimeout(ms - previous);
      previous = ms;
      frames.push({ ms, ...await page.evaluate(() => {
        const styleOf = (selector) => {
          const element = document.querySelector(selector);
          if (!element) return null;
          const style = getComputedStyle(element);
          return { opacity: style.opacity, transform: style.transform, animation: style.animationName, duration: style.animationDuration, delay: style.animationDelay };
        };
        return {
          enhanced: document.querySelector('.case-page')?.classList.contains('reveal-enhanced'),
          introRevealed: document.querySelector('.case-intro')?.classList.contains('is-revealed'),
          header: styleOf('.case-header-home'),
          title: styleOf('h1'),
          lede: styleOf('.case-lede'),
          meta: [...document.querySelectorAll('.case-meta-item')].map((element) => { const style = getComputedStyle(element); return { opacity: style.opacity, transform: style.transform, animation: style.animationName, delay: style.animationDelay }; }),
          hero: styleOf('.case-hero-media .project-media'),
          overflow: document.documentElement.scrollWidth > window.innerWidth,
        };
      }) });
    }
    console.log(JSON.stringify({ reduced, frames, errors }, null, 2));
    await context.close();
  }
} finally {
  await browser.close();
}
