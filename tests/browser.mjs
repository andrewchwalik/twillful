import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
import { siteProjects } from '../src/projects.js';
import { heroCards, mobileHeroKeys } from '../src/heroCards.js';

const root = process.cwd();
const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'application/javascript', '.webp': 'image/webp', '.woff2': 'font/woff2', '.png': 'image/png' };
const server = createServer(async (request, response) => {
  const file = path.resolve(root, '.' + new URL(request.url, 'http://localhost').pathname.replace(/\/$/, '/index.html'));
  if (!file.startsWith(root + path.sep)) { response.writeHead(403).end(); return; }
  try { response.setHeader('Content-Type', types[path.extname(file)] || 'application/octet-stream'); response.end(await readFile(file)); }
  catch { response.writeHead(404).end(); }
});
await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
const base = `http://127.0.0.1:${server.address().port}`;
let browser;
try {
  browser = await chromium.launch({ ...(process.env.BROWSER_EXECUTABLE ? { executablePath: process.env.BROWSER_EXECUTABLE } : { channel: process.env.BROWSER_CHANNEL || 'chrome' }), headless: true });
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.route('**/*.workers.dev/**', route => route.abort());
  await page.goto(base);
  await page.waitForSelector('.saas-hero-shell.is-ready');
  await page.evaluate(() => {
    window.heroAnimations = [...document.querySelectorAll('.hero-card')].map(card => card.getAnimations()[0]);
    window.heroAnimations.forEach(animation => animation?.pause());
  });
  await mkdir('/tmp/twillful-checks', { recursive: true });
  for (const time of [0, 350, 700, 1100, 1600, 2199]) {
    await page.evaluate(time => window.heroAnimations.forEach(animation => { if (animation) animation.currentTime = time; }), time);
    await page.screenshot({ path: `/tmp/twillful-checks/entrance-${time}.png` });
  }
  await page.evaluate(() => window.heroAnimations.forEach(animation => animation?.finish()));
  await page.waitForTimeout(150);
  assert.equal(await page.locator('.contact-bubble--incoming').count(), 0, 'contact chat should not start at page load');
  await page.waitForFunction(() => document.querySelectorAll('.hero-card[data-highlighted="true"]').length === 1);
  await page.waitForTimeout(450);
  const firstHighlight = await page.locator('.hero-card[data-highlighted="true"]').getAttribute('data-card-key');
  assert.equal(await page.locator('.hero-hover-pill').evaluate(pill => getComputedStyle(pill).opacity), '1');
  await page.waitForFunction(key => {
    const cards = document.querySelectorAll('.hero-card[data-highlighted="true"]');
    return cards.length === 1 && cards[0].dataset.cardKey !== key;
  }, firstHighlight, { timeout: 3500 });
  const manualCard = page.locator('.hero-card[data-card-key="c"]');
  assert.equal(await manualCard.getAttribute('href'), 'https://sweatythumb.com/');
  assert.ok(await manualCard.locator('img').evaluate(image => image.complete && image.naturalWidth > 0 && image.currentSrc.includes('sweatythumb-abstract')));
  const manualPoint = await manualCard.evaluate(card => {
    const rect = card.getBoundingClientRect();
    return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
  });
  await page.mouse.move(manualPoint.x, manualPoint.y);
  await page.waitForFunction(() => document.querySelector('.hero-card[data-highlighted="true"]')?.dataset.cardKey === 'c');
  await page.waitForTimeout(2400);
  assert.equal(await page.locator('.hero-hover-pill').textContent(), 'SweatyThumb');
  assert.equal(await page.locator('.hero-card[data-highlighted="true"]').count(), 1);
  assert.equal(await page.locator('.hero-card[data-highlighted="true"]').getAttribute('data-card-key'), 'c', 'manual hover must hold past the automatic interval');
  await page.screenshot({ path: '/tmp/twillful-checks/header-spotlight-hover.png' });
  await page.mouse.move(0, 0);
  await page.waitForFunction(() => document.querySelector('.hero-card[data-highlighted="true"]')?.dataset.cardKey === 'wash', null, { timeout: 1500 });
  console.log('Automatic header spotlight, single-label hover override, and resume verified.');
  for (const width of [320, 360, 390, 430, 480, 540, 620, 639, 640, 768, 900, 1024, 1100, 1200, 1440]) {
    await page.setViewportSize({ width, height: 1000 });
    await page.waitForTimeout(450);
    const fan = await page.evaluate(() => {
      const cards = [...document.querySelectorAll('.hero-card')].filter(card => card.offsetWidth).map(card => card.getBoundingClientRect());
      const textRects = selector => {
        const root = document.querySelector(selector);
        const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
        const rects = [];
        while (walker.nextNode()) {
          if (!walker.currentNode.textContent.trim()) continue;
          const range = document.createRange();
          range.selectNodeContents(walker.currentNode);
          rects.push(...range.getClientRects());
        }
        return rects;
      };
      const copy = [...textRects('h1'), ...textRects('.hero-subcopy')];
      const overlap = cards.some(card => copy.some(text => card.left < text.right && card.right > text.left && card.top < text.bottom && card.bottom > text.top));
      const middle = [cards[Math.floor(cards.length / 2)]];
      return { count: cards.length, left: Math.min(...cards.map(card => card.left)), right: Math.max(...cards.map(card => card.right)),
        top: Math.min(...cards.map(card => card.top)), bottom: Math.max(...cards.map(card => card.bottom)),
        centerTop: Math.min(...middle.map(card => card.top)), centerBottom: Math.max(...middle.map(card => card.bottom)), overlap,
        heading: document.querySelector('h1').getBoundingClientRect().bottom,
        description: document.querySelector('.hero-subcopy').getBoundingClientRect().top };
    });
    assert.equal(fan.count, width < 640 ? 4 : 7);
    assert.ok(fan.left >= 8 && fan.right <= width - 8, `header cards leave the screen at ${width}px: ${JSON.stringify(fan)}`);
    assert.ok(Math.abs((fan.left + fan.right) / 2 - width / 2) < 8, `header fan is not centered at ${width}px`);
    assert.equal(fan.overlap, false, `header artwork covers copy at ${width}px: ${JSON.stringify(fan)}`);
    assert.ok(fan.centerTop - fan.heading < (width >= 640 && width < 1024 ? 145 : 105), `headline must sit close to the center of the curve at ${width}px`);
    assert.ok(fan.description - fan.centerBottom > 20 && fan.description - fan.centerBottom < 60, `description must nest below the center cards at ${width}px: ${JSON.stringify(fan)}`);
    await page.screenshot({ path: `/tmp/twillful-checks/header-${width}.png` });
    console.log(`All ${fan.count} visible header cards fit and stay centered at ${width}px.`);
  }
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const width of [1440, 1920, 2560]) {
    await page.setViewportSize({ width, height: 1200 });
    await page.waitForTimeout(100);
    const cards = await page.locator('.hero-card').evaluateAll(elements => elements.map(card => {
      const rect = card.getBoundingClientRect();
      return { left: rect.left, right: rect.right, top: rect.top, bottom: rect.bottom, height: rect.height, centerY: rect.top + rect.height / 2, transform: getComputedStyle(card).transform };
    }));
    assert.ok(cards[0].height > cards[3].height * 1.8, 'outer cards must be dramatically taller than the center');
    assert.ok(cards.every(card => Math.abs(card.centerY - cards[3].centerY) < 1), 'all cards must share the curved gallery centerline');
    assert.ok(cards.every(card => card.transform.startsWith('matrix3d')), 'perspective must be rendered, not a flat rotation');
    for (let i = 1; i < cards.length; i++) assert.ok(cards[i].left - cards[i - 1].right > 3, 'artworks must not overlap or hide each other');
    assert.ok(cards[0].left >= 8 && cards.at(-1).right <= width - 8);
    const copy = await page.evaluate(() => ({ heading: document.querySelector('h1').getBoundingClientRect().bottom, description: document.querySelector('.hero-subcopy').getBoundingClientRect().top }));
    assert.ok(cards[0].top < copy.heading, 'headline should nest into the upper curve on desktop');
    assert.ok(copy.description < cards[0].bottom, 'description should nest into the lower curve on desktop');
    await page.screenshot({ path: `/tmp/twillful-checks/curved-gallery-${width}.png` });
  }
  await page.setViewportSize({ width: 1440, height: 1000 });
  for (const card of heroCards) {
    await page.evaluate(key => document.querySelector(`.hero-card[data-card-key="${key}"]`).dispatchEvent(new PointerEvent('pointerover', { bubbles: true, pointerType: 'mouse' })), card.key);
    await page.waitForTimeout(450);
    assert.equal(await page.locator('.hero-hover-pill').textContent(), card.company);
    assert.ok(await page.locator(`.hero-card[data-card-key="${card.key}"] img`).evaluate(image => image.complete && image.naturalWidth > 0));
    const label = await page.locator('.hero-hover-pill').evaluate(pill => {
      const rect = pill.getBoundingClientRect();
      const card = document.querySelector(`.hero-card[data-card-key="${pill.dataset.cardKey}"]`);
      return { left: rect.left, right: rect.right, top: rect.top, opacity: getComputedStyle(pill).opacity,
        yaw: parseFloat(pill.style.getPropertyValue('--callout-yaw')), cardYaw: parseFloat(getComputedStyle(card).getPropertyValue('--pose-yaw')),
        tilt: parseFloat(pill.style.getPropertyValue('--callout-tilt')), transform: getComputedStyle(pill).transform };
    });
    assert.equal(label.yaw, 0);
    assert.ok(label.transform.startsWith('matrix('));
    assert.equal(label.opacity, '1');
    assert.ok(label.left >= 8 && label.right <= 1432 && label.top >= 0, `curved callout leaves the viewport: ${JSON.stringify(label)}`);
    if (Math.abs(label.cardYaw) >= 30) assert.ok(Math.abs(label.tilt) > 4, 'labels follow the projected card edge');
    if (['a', 'lead', 'foldover'].includes(card.key)) await page.screenshot({ path: `/tmp/twillful-checks/curved-label-${card.key}.png` });
    await page.evaluate(key => document.querySelector(`.hero-card[data-card-key="${key}"]`).dispatchEvent(new PointerEvent('pointerout', { bubbles: true, pointerType: 'mouse', relatedTarget: document.body })), card.key);
  }
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  const mobile = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 });
  mobile.on('pageerror', error => errors.push(error.message));
  await mobile.goto(base);
  await mobile.waitForSelector('.saas-hero-shell.is-ready');
  await mobile.evaluate(() => {
    window.heroAnimations = [...document.querySelectorAll('.hero-card')].map(card => card.getAnimations()[0]);
    window.heroAnimations.forEach(animation => animation?.pause());
  });
  for (const time of [0, 350, 700, 1100, 1600, 2199]) {
    await mobile.evaluate(time => window.heroAnimations.forEach(animation => { if (animation) animation.currentTime = time; }), time);
    await mobile.waitForTimeout(20);
    const bounds = await mobile.evaluate(() => [...document.querySelectorAll('.hero-card')].filter(card => card.offsetWidth).map(card => {
      const rect = card.getBoundingClientRect();
      return { left: rect.left, right: rect.right, top: rect.top };
    }));
    assert.ok(bounds.every(rect => rect.left >= 8 && rect.right <= 382), `mobile entrance leaves the screen at ${time}ms`);
    if (time === 0) assert.ok(bounds.every(rect => rect.top > 844), 'mobile cards must still begin below the fold');
  }
  await mobile.evaluate(() => window.heroAnimations.forEach(animation => animation?.finish()));
  await mobile.waitForTimeout(2800);
  await mobile.waitForFunction(() => document.querySelectorAll('.hero-card[data-highlighted="true"]').length === 1);
  for (const labelWidth of [320, 390, 639]) {
    await mobile.setViewportSize({ width: labelWidth, height: 844 });
    await mobile.waitForTimeout(80);
    for (let i = 0; i < mobileHeroKeys.length; i++) {
    await mobile.evaluate(key => {
      const card = document.querySelector(`.hero-card[data-card-key="${key}"]`);
      card.focus();
      // Use a mouse-type pointer event to inspect each responsive callout without navigating.
      card.dispatchEvent(new PointerEvent('pointerover', { bubbles: true, pointerType: 'mouse' }));
    }, mobileHeroKeys[i]);
    await mobile.waitForTimeout(450);
    const label = await mobile.locator('.hero-hover-pill').evaluate(pill => {
      const rect = pill.getBoundingClientRect();
      return { left: rect.left, right: rect.right, top: rect.top, heading: document.querySelector('h1').getBoundingClientRect().bottom,
        opacity: getComputedStyle(pill).opacity, height: rect.height,
        center: rect.left + rect.width / 2,
        yaw: parseFloat(pill.style.getPropertyValue('--callout-yaw')),
        cardYaw: parseFloat(getComputedStyle(document.querySelector(`.hero-card[data-card-key="${pill.dataset.cardKey}"]`)).getPropertyValue('--pose-yaw')),
        transform: getComputedStyle(pill).transform,
        cardCenter: (() => { const card = document.querySelector(`.hero-card[data-card-key="${pill.dataset.cardKey}"]`).getBoundingClientRect(); return card.left + card.width / 2; })() };
    });
    assert.ok(label.left >= 0 && label.right <= labelWidth, `mobile company label leaves the screen: ${JSON.stringify(label)}`);
    assert.ok(label.top > label.heading + 4, `mobile company label overlaps the title: ${JSON.stringify(label)}`);
    assert.equal(label.opacity, '1');
    assert.equal(label.yaw, 0, 'labels avoid perspective distortion on mobile');
    assert.ok(label.transform.startsWith('matrix('), 'label renders without perspective distortion');
    if (i > 1 && i < mobileHeroKeys.length - 2) assert.ok(Math.abs(label.center - label.cardCenter) < 6, `interior labels must remain over their card: ${JSON.stringify(label)}`);
    assert.ok(label.height >= 20, 'mobile labels must remain readable');
    if (i === 0) await mobile.screenshot({ path: `/tmp/twillful-checks/mobile-spotlight-${labelWidth}.png` });
    await mobile.evaluate(() => {
      const card = document.querySelector('.hero-card[data-highlighted="true"]');
      card.dispatchEvent(new PointerEvent('pointerout', { bubbles: true, pointerType: 'mouse', relatedTarget: document.body }));
      card.blur();
    });
    }
  }
  await mobile.screenshot({ path: '/tmp/twillful-checks/mobile-header-final.png' });
  await mobile.setViewportSize({ width: 844, height: 390 });
  await mobile.waitForTimeout(100);
  assert.ok(await mobile.evaluate(() => [...document.querySelectorAll('.hero-card')].filter(card => card.offsetWidth).every(card => {
    const rect = card.getBoundingClientRect();
    return rect.left >= 8 && rect.right <= innerWidth - 8;
  })), 'cards must stay together when the phone rotates');
  await mobile.emulateMedia({ reducedMotion: 'reduce' });
  await mobile.setViewportSize({ width: 320, height: 740 });
  await mobile.waitForTimeout(100);
  assert.ok(await mobile.evaluate(() => [...document.querySelectorAll('.hero-card')].filter(card => card.offsetWidth).every(card => {
    const rect = card.getBoundingClientRect();
    return rect.left >= 8 && rect.right <= innerWidth - 8;
  })), 'reduced-motion cards must also fit the mobile viewport');
  await mobile.close();
  console.log('Mobile entrance, phone rotation, and reduced-motion fan verified.');
  for (const row of await page.locator('#about .gallery-track').all()) {
    for (const project of Object.values(siteProjects)) {
      assert.ok(await row.locator(`a[href="${project.url}"]`).count(), `${project.company} must appear in both portfolio rows`);
    }
  }
  for (const width of [390, 1440, 2560, 5120, 7680]) {
    await page.setViewportSize({ width, height: 1000 });
    await page.mouse.move(0, 0);
    await page.locator('#about').scrollIntoViewIfNeeded();
    await page.waitForTimeout(200);
    for (const phase of [0, 0.25, 0.5, 0.9999, 1.0001, 7.75]) {
      const rows = await page.evaluate(phase => [...document.querySelectorAll('.gallery-track')].map(track => {
        const animation = track.getAnimations().find(item => item.animationName?.startsWith('gallery-scroll'));
        animation.pause();
        animation.currentTime = animation.effect.getTiming().duration * phase;
        return animation;
      }).length, phase);
      assert.equal(rows, 2);
      await page.waitForTimeout(25);
      const coverage = await page.evaluate(() => [...document.querySelectorAll('.gallery-track')].map(track => {
        const cards = [...track.querySelectorAll('.gallery-mini-card')].map(card => card.getBoundingClientRect())
          .filter(rect => rect.right >= 0 && rect.left <= innerWidth).sort((a, b) => a.left - b.left);
        return { first: cards[0]?.left, last: cards.at(-1)?.right, gap: Math.max(0, ...cards.slice(1).map((card, i) => card.left - cards[i].right)) };
      }));
      for (const row of coverage) {
        assert.ok(row.first <= 20, `empty left edge: ${width}px phase ${phase}: ${JSON.stringify(row)}`);
        assert.ok(row.last >= width - 20, `empty right edge: ${width}px phase ${phase}: ${JSON.stringify(row)}`);
        assert.ok(row.gap < 22, `gap within row: ${width}px phase ${phase}`);
      }
    }
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false, `horizontal overflow at ${width}px`);
    await page.screenshot({ path: `/tmp/twillful-checks/portfolio-${width}.png` });
    console.log(`Continuous rows verified at ${width}px, including loop boundaries and 7+ cycles.`);
  }
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.locator('#about').scrollIntoViewIfNeeded();
  await page.evaluate(() => document.querySelectorAll('.gallery-track').forEach(track => track.getAnimations().forEach(animation => { animation.currentTime = 0; animation.play(); })));
  await page.mouse.move(600, 100);
  const target = page.locator('.gallery-wave').first().locator('.gallery-mini-card').filter({ has: page.locator('img') }).nth(5);
  await page.locator('.gallery-wave').first().scrollIntoViewIfNeeded();
  const point = await target.evaluate(element => {
    const rect = element.getBoundingClientRect();
    return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
  });
  await page.mouse.move(point.x, point.y);
  await page.waitForTimeout(350);
  assert.equal(await page.locator('.gallery-track').first().getAttribute('data-paused'), 'true');
  const pill = await target.locator('.gallery-hover-pill').evaluate(element => ({ opacity: getComputedStyle(element).opacity, height: element.getBoundingClientRect().height }));
  assert.equal(pill.opacity, '1');
  assert.ok(pill.height > 30);
  await page.screenshot({ path: '/tmp/twillful-checks/portfolio-hover.png' });
  await page.evaluate(() => window.dispatchEvent(new Event('blur')));
  await page.waitForTimeout(50);
  assert.equal(await page.locator('.gallery-track').first().getAttribute('data-paused'), 'false', 'tab changes must clear stale pauses');
  await page.mouse.move(0, 0);
  await page.locator('#services').scrollIntoViewIfNeeded();
  assert.equal(await page.locator('.trust-marquee').count(), 0);
  assert.equal(await page.locator('.case-card-badges').count(), 0, 'case-study artwork must not have bubble badges');
  await page.locator('.case-card').first().scrollIntoViewIfNeeded();
  await page.screenshot({ path: '/tmp/twillful-checks/firelands-card-desktop.png' });
  await page.locator('.case-card').first().click();
  await page.waitForURL('**/case-studies/firelands-united/');
  assert.equal(await page.locator('h1').textContent(), 'A website that feels like the club.');
  assert.equal(await page.locator('.saas-hero-shell').count(), 0, 'case page must hydrate its own content');
  for (const width of [320, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 1000 });
    await page.waitForTimeout(200);
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `case study overflows at ${width}px`);
    await page.screenshot({ path: `/tmp/twillful-checks/firelands-case-${width}.png`, fullPage: true });
  }
  await page.reload();
  assert.equal(await page.locator('h1').textContent(), 'A website that feels like the club.');
  for (const slug of ['firelands-united', 'bluebird', 'lakeside-laundromat']) {
    await page.goto(`${base}/case-studies/${slug}/`);
    assert.equal(await page.locator('.case-tags, .case-card-badges').count(), 0, `case-study bubbles must be absent on ${slug}`);
    assert.equal(await page.locator('.case-results-strip').count(), 1);
    assert.equal(await page.locator('.case-contents').count(), 0, 'story navigation must be removed');
    const related = page.locator('.case-sidebar .case-more-work');
    assert.equal(await related.count(), 2, 'each case study must recommend the other two');
    for (const width of [390, 1440]) {
      await page.setViewportSize({ width, height: 1000 });
      assert.equal(await related.first().isVisible(), true, `related cards must be visible at ${width}px`);
      assert.equal(await related.last().isVisible(), true, `both related cards must be visible at ${width}px`);
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `related cards must not overflow at ${width}px`);
    }
  }
  const recommendation = page.locator('.case-sidebar .case-more-work a').first();
  const destination = await recommendation.getAttribute('href');
  await recommendation.click();
  await page.waitForURL(`${base}${destination}`);
  assert.equal(await page.locator('.case-sidebar .case-more-work').count(), 2);
  await page.locator('a[href="/#contact"]').first().click();
  await page.waitForURL('**/#contact');
  assert.equal(await page.locator('#contact form').count(), 1);
  await page.goto(base);
  await page.waitForSelector('.saas-hero-shell.is-ready');
  assert.equal(await page.locator('footer a[href="/zaptap/"]').count(), 0);
  const broken = await page.evaluate(() => [...document.images].filter(image => image.complete && !image.naturalWidth).map(image => image.src));
  assert.deepEqual(broken, []);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.waitForTimeout(100);
  const motion = await page.evaluate(() => document.querySelector('.gallery-track').getAnimations().length);
  assert.equal(motion, 0, 'reduced-motion preference disables marquee animation');
  assert.deepEqual(errors, []);
  console.log('Hero timeline, hover labels, tab resume, case study navigation, reduced motion, and image loading verified.');
} finally {
  await browser?.close();
  await new Promise(resolve => server.close(resolve));
}
