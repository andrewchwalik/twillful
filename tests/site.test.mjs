import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { JSDOM } from 'jsdom';
import postcss from 'postcss';
import { siteProjects } from '../src/projects.js';
import { heroCards } from '../src/heroCards.js';
const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');
const jsPath = html.match(/src="(\/assets\/build\/[^" ]+\.js)"/)[1];
const cssPath = html.match(/href="(\/assets\/build\/[^" ]+\.css)"/)[1];
const js = await readFile(new URL('..' + jsPath, import.meta.url), 'utf8');
const css = await readFile(new URL('..' + cssPath, import.meta.url), 'utf8');
async function settle(check) {
  for (let i = 0; i < 40; i++) { if (check()) return; await new Promise(resolve => setTimeout(resolve, 10)); }
  assert.ok(check(), 'render did not settle');
}
test('production assets are local, minified, and reproducible', async () => {
  assert.doesNotMatch(html, /unpkg|cdn.tailwindcss|text\/babel/);
  assert.doesNotMatch(js, /Download the React DevTools|react\.development/);
  assert.match(html, /<title>twillful<\/title>/);
  await access(new URL('..' + jsPath, import.meta.url));
  await access(new URL('..' + cssPath, import.meta.url));
  execFileSync(process.execPath, ['scripts/build.mjs']);
  assert.equal(await readFile(new URL('../index.html', import.meta.url), 'utf8'), html);
  assert.equal(await readFile(new URL('..' + jsPath, import.meta.url), 'utf8'), js);
  assert.equal(await readFile(new URL('..' + cssPath, import.meta.url), 'utf8'), css);
});
test('the curved header includes the selected projects with optimized SweatyThumb artwork', async () => {
  const document = new JSDOM(html).window.document;
  const cards = document.querySelectorAll('.hero-card');
  assert.equal(cards.length, heroCards.length);
  const sweaty = document.querySelector('.hero-card[data-card-key="c"]');
  assert.equal(sweaty.getAttribute('href'), 'https://sweatythumb.com/');
  assert.equal(sweaty.getAttribute('target'), '_blank');
  assert.equal(sweaty.getAttribute('aria-label'), 'Visit SweatyThumb');
  const image = sweaty.querySelector('img');
  assert.equal(image.alt, 'SweatyThumb');
  assert.match(image.getAttribute('src'), /\/assets\/optimized\/sweatythumb-abstract-384-[a-f0-9]+\.webp$/);
  assert.match(image.getAttribute('srcset'), /sweatythumb-abstract-160-/);
  await access(new URL('..' + image.getAttribute('src'), import.meta.url));
  assert.equal(document.querySelector('.saas-hero-shell a[href="https://www.thecaptionlab.com/"]'), null);
  assert.ok(document.querySelector('#about a[href="https://www.thecaptionlab.com/"]'), 'Caption Lab remains in the portfolio');
});
test('both portfolio rows contain every registered project and every header site', () => {
  const dom = new JSDOM(html);
  try {
    const document = dom.window.document;
    const rows = document.querySelectorAll('#about .gallery-track');
    assert.equal(rows.length, 2);
    for (const row of rows) {
      for (const project of Object.values(siteProjects)) {
        const card = row.querySelector(`a[href="${project.url}"]`);
        assert.ok(card, `${project.company} is missing from a portfolio row`);
        assert.equal(card.querySelector('.gallery-hover-pill').textContent, project.company);
        assert.equal(card.target, '_blank');
        assert.ok(card.querySelector('img'));
      }
      for (const headerCard of document.querySelectorAll('.hero-card[href]')) {
        assert.ok(row.querySelector(`a[href="${headerCard.getAttribute('href')}"]`), 'header sites must also be in the portfolio');
      }
    }
  } finally { dom.window.close(); }
});
test('The Wash Company has its own optimized mosaic card and website link', async () => {
  const dom = new JSDOM(html);
  try {
    const document = dom.window.document;
    const card = document.querySelector('.hero-card[data-card-key="wash"]');
    assert.equal(card.getAttribute('href'), 'https://wash.ooo/');
    assert.equal(card.getAttribute('aria-label'), 'Visit The Wash Company');
    assert.equal(card.querySelector('img').alt, 'The Wash Company');
    const image = card.querySelector('img').getAttribute('src');
    assert.match(image, /\/assets\/optimized\/wash-company-glass-mosaic-384-[a-f0-9]+\.webp$/);
    await access(new URL('..' + image, import.meta.url));
    for (const row of document.querySelectorAll('#about .gallery-track')) {
      const link = row.querySelector('a[href="https://wash.ooo/"]');
      assert.equal(link.querySelector('.gallery-hover-pill').textContent, 'The Wash Company');
      assert.match(link.querySelector('img').getAttribute('src'), /wash-company-glass-mosaic-160-/);
      assert.equal(link.target, '_blank');
    }
  } finally { dom.window.close(); }
});
test('Foldover replaces the personal site in the seven-card header and both remain in the portfolio', async () => {
  const dom = new JSDOM(html);
  try {
    const document = dom.window.document;
    assert.equal(document.querySelectorAll('.hero-card').length, 7);
    const card = document.querySelector('.hero-card[data-card-key="foldover"]');
    assert.equal(card.getAttribute('href'), 'https://foldover.xyz/');
    assert.equal(card.getAttribute('aria-label'), 'Visit Foldover');
    assert.equal(card.querySelector('img').alt, 'Foldover');
    assert.equal(card.style.getPropertyValue('--card-x'), '535px');
    assert.equal(card.style.getPropertyValue('--card-scale'), '1.32');
    assert.equal(card.style.getPropertyValue('--card-yaw'), '-30deg');
    const image = card.querySelector('img').getAttribute('src');
    assert.match(image, /\/assets\/optimized\/foldover-paper-sculpture-384-[a-f0-9]+\.webp$/);
    await access(new URL('..' + image, import.meta.url));
    assert.equal(document.querySelector('.saas-hero-shell a[href="https://andrewchwalik.com/"]'), null);
    for (const row of document.querySelectorAll('#about .gallery-track')) {
      const foldover = row.querySelector('a[href="https://foldover.xyz/"]');
      assert.equal(foldover.querySelector('.gallery-hover-pill').textContent, 'Foldover');
      assert.match(foldover.querySelector('img').getAttribute('src'), /foldover-paper-sculpture-160-/);
      assert.equal(foldover.target, '_blank');
      assert.ok(row.querySelector('a[href="https://andrewchwalik.com/"]'), 'personal site stays in both portfolio rows');
    }
  } finally { dom.window.close(); }
});
test('rendered site supports motion changes, canonical links, and live feedback', async () => {
  const dom = new JSDOM(html, { url: 'https://example.invalid/', runScripts: 'outside-only', pretendToBeVisual: true });
  const { window } = dom;
  const listeners = new Set();
  const media = { matches: true, addEventListener: (_, fn) => listeners.add(fn), removeEventListener: (_, fn) => listeners.delete(fn) };
  window.matchMedia = () => media;
  window.IntersectionObserver = class { constructor(callback) { this.callback = callback; } observe() { this.callback([{ isIntersecting: true }]); } disconnect() {} };
  let animations = 0;
  window.Element.prototype.getAnimations = () => [];
  window.Element.prototype.animate = () => { animations++; return { cancel() {} }; };
  const requests = [];
  window.fetch = async (url, options) => { requests.push({ url, body: JSON.parse(options.body) }); return { ok: true }; };
  window.eval(js);
  try {
    await settle(() => window.document.querySelector('.contact-bubble--reply'));
    const document = window.document;
    assert.equal(animations, 0, 'reduced motion skips Web Animations');
    assert.equal(document.querySelector('#year').textContent, String(new Date().getFullYear()));
    assert.equal(document.querySelectorAll('.trust-marquee').length, 0);
    assert.equal(document.querySelectorAll('.case-card').length, 3);
    assert.equal(document.querySelectorAll('#about button').length, 0);
    const links = [...document.querySelectorAll('#about a')].filter(link => link.tabIndex >= 0);
    assert.equal(links.length, Object.keys(siteProjects).length);
    assert.equal(new Set(links.map(link => link.href)).size, Object.keys(siteProjects).length);
    assert.ok(links.every(link => !link.closest('[aria-hidden="true"]')));
    assert.equal(document.querySelectorAll('main').length, 1);
    assert.equal(document.querySelector('.skip-link').hash, '#main');
    assert.equal(document.querySelector('[role="status"]').getAttribute('aria-live'), 'polite');
    media.matches = false; listeners.forEach(fn => fn());
    await settle(() => animations === heroCards.length);
    media.matches = true; listeners.forEach(fn => fn());
    await settle(() => [...document.querySelectorAll('.hero-card')].every(card => card.style.opacity === '1'));
    const form = document.querySelector('form');
    const submit = () => form.dispatchEvent(new window.Event('submit', { bubbles: true, cancelable: true }));
    submit();
    await settle(() => document.querySelector('[role="status"]').textContent.includes('Please add'));
    assert.equal(requests.length, 0);
    for (const [name, value] of Object.entries({ name: 'Test', company: 'Example', phone: '123' })) document.querySelector(`[name="${name}"]`).value = value;
    submit();
    await settle(() => document.querySelector('[role="status"]').textContent.includes('Inquiry sent'));
    assert.equal(requests.length, 1, 'only mocked delivery occurs');
    assert.equal(document.querySelector('[name="name"]').value, '');
    window.fetch = async () => { throw new Error('mock offline'); };
    for (const [name, value] of Object.entries({ name: 'Test', company: 'Example', phone: '123' })) document.querySelector(`[name="${name}"]`).value = value;
    submit();
    await settle(() => document.querySelector('[role="status"]').textContent.includes('Submission failed'));
    assert.equal(document.querySelector('[name="name"]').value, 'Test', 'failure preserves entered values');
  } finally { window.close(); }
});
test('compiled reduced-motion CSS retains visible content and disables motion', () => {
  const ast = postcss.parse(css);
  let reduced;
  ast.walkAtRules('media', rule => { if (rule.params.includes('prefers-reduced-motion')) reduced = rule; });
  assert.ok(reduced);
  const text = reduced.toString();
  assert.match(text, /animation:none!important/);
  assert.match(text, /scroll-behavior:auto/);
  assert.match(text, /opacity:1/);
  assert.match(text, /flex-wrap:wrap/);
  assert.match(text, /aria-hidden=true/);
});

test('case-study cards and pages omit category and service bubbles', async () => {
  const home = new JSDOM(html);
  try {
    const cards = home.window.document.querySelectorAll('.case-card');
    assert.equal(cards.length, 3);
    for (const card of cards) {
      assert.equal(card.querySelector('.case-card-badges'), null);
      assert.doesNotMatch(card.textContent, /Website redesign|Sports & community|Food & hospitality|Local services/);
      assert.ok(card.querySelector('.case-card-art img'));
      assert.ok(card.querySelector('.case-card-result'));
      assert.ok(card.querySelector('.case-card-link'));
    }
  } finally { home.window.close(); }
  for (const slug of ['firelands-united', 'bluebird', 'lakeside-laundromat']) {
    const page = new JSDOM(await readFile(new URL(`../case-studies/${slug}/index.html`, import.meta.url), 'utf8'));
    try {
      const document = page.window.document;
      assert.equal(document.querySelector('.case-tags, .case-card-badges'), null);
      assert.doesNotMatch(document.querySelector('.case-intro').textContent, /Website redesign|Custom development|Ongoing support/);
      assert.ok(document.querySelector('.case-deck'));
      assert.ok(document.querySelector('.case-results-strip'));
      assert.ok(document.querySelector('#partnership'));
    } finally { page.window.close(); }
  }
});

test('case-study sidebars replace story navigation with two other case studies', async () => {
  const slugs = ['firelands-united', 'bluebird', 'lakeside-laundromat'];
  for (const slug of slugs) {
    const dom = new JSDOM(await readFile(new URL(`../case-studies/${slug}/index.html`, import.meta.url), 'utf8'));
    try {
      const document = dom.window.document;
      assert.equal(document.querySelector('.case-contents, nav[aria-label="In this case study"]'), null);
      assert.doesNotMatch(document.body.textContent, /In this story/);
      assert.ok(document.querySelector('.case-sidebar .case-summary'));
      const cards = [...document.querySelectorAll('.case-sidebar .case-more-work')];
      assert.equal(cards.length, 2);
      const destinations = cards.map(card => card.querySelector('a').getAttribute('href'));
      assert.deepEqual(destinations.sort(), slugs.filter(other => other !== slug).map(other => `/case-studies/${other}/`).sort());
      for (const card of cards) {
        assert.ok(card.querySelector('p').textContent.trim());
        assert.match(card.querySelector('a').getAttribute('aria-label'), /^Read the .+ case study$/);
        await access(new URL('..' + card.querySelector('img').getAttribute('src'), import.meta.url));
        await access(new URL('..' + card.querySelector('a').getAttribute('href') + 'index.html', import.meta.url));
      }
    } finally { dom.window.close(); }
  }
});

test('case study card replaces logos and opens a standalone case study', async () => {
  const home = new JSDOM(html).window.document;
  assert.equal(home.querySelector('.trust-marquee'), null);
  const card = home.querySelector('#services .case-card');
  assert.equal(card.getAttribute('href'), '/case-studies/firelands-united/');
  assert.match(card.textContent, /780%\+/);
  assert.match(card.textContent, /more sessions/);
  assert.doesNotMatch(card.textContent, /pending confirmation/);
  const caseHtml = await readFile(new URL('../case-studies/firelands-united/index.html', import.meta.url), 'utf8');
  const page = new JSDOM(caseHtml).window.document;
  assert.equal(page.querySelectorAll('h1').length, 1);
  assert.match(page.title, /Firelands United/);
  assert.equal(page.querySelector('link[rel="canonical"]').href, 'https://twillful.ooo/case-studies/firelands-united/');
  for (const id of ['challenge', 'approach', 'results', 'partnership']) assert.ok(page.getElementById(id));


  assert.ok(page.querySelector('a[href="/#contact"]'));
  assert.equal(page.querySelector('.case-back'), null);
  for (const image of page.images) await access(new URL('..' + image.getAttribute('src'), import.meta.url));
  assert.doesNotMatch(caseHtml, /<blockquote/);
});
