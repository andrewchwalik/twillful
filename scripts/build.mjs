import { build, transform } from 'esbuild';
import postcss from 'postcss';
import tailwindcss from 'tailwindcss';
import autoprefixer from 'autoprefixer';
import { createHash } from 'node:crypto';
import { readFile, writeFile, mkdir, readdir, unlink } from 'node:fs/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';
import { optimizeImages } from './images.mjs';
import { heroCards, heroImageSizes } from '../src/heroCards.js';
const root = fileURLToPath(new URL('../', import.meta.url));
process.chdir(root);
const images = await optimizeImages();
const output = path.join(root, 'assets/build');
const js = await build({
  entryPoints: ['src/main.jsx'], bundle: true, write: false, minify: true,
  format: 'esm', platform: 'browser', target: ['es2020'],
  define: { 'process.env.NODE_ENV': '"production"' }, legalComments: 'eof'
});
const css = await postcss([tailwindcss('./tailwind.config.cjs'), autoprefixer]).process(
  await readFile('src/styles.css', 'utf8'), { from: 'src/styles.css' }
);
const minifiedCss = await transform(css.css, { loader: 'css', minify: true, target: ['es2020'] });
const files = [];
await mkdir(output, { recursive: true });
for (const [extension, contents] of [['js', js.outputFiles[0].text], ['css', minifiedCss.code]]) {
  const hash = createHash('sha256').update(contents).digest('hex').slice(0, 12);
  const name = `app-${hash}.${extension}`;
  await writeFile(path.join(output, name), contents);
  files.push(name);
}
const template = await readFile('src/index.html', 'utf8');
const serverFile = path.join(output, 'render.mjs');
await build({
  entryPoints: ['src/server.jsx'], bundle: true, outfile: serverFile,
  format: 'esm', platform: 'node', packages: 'external',
  define: { 'process.env.NODE_ENV': '"production"' }
});
let markup;
let caseStudyHtml;
let bluebirdCaseHtml;
let lakesideCaseHtml;
try {
  ({ html: markup, caseStudyHtml, bluebirdCaseHtml, lakesideCaseHtml } = await import(pathToFileURL(serverFile).href));
} finally {
  await unlink(serverFile);
}
const preloads = heroCards.map(card => {
  const versions = images[card.image];
  return `<link rel="preload" as="image" href="${versions.at(-1).src}" imagesrcset="${versions.map(image => `${image.src} ${image.width}w`).join(', ')}" imagesizes="${heroImageSizes}" />`;
}).join('\n  ');
await writeFile('index.html', template
  .replace('<!-- BUILD_HTML -->', markup)
  .replace('<!-- BUILD_PRELOADS -->', preloads)
  .replace('<!-- BUILD_CSS -->', `<link rel="stylesheet" href="/assets/build/${files[1]}" />`)
  .replace('<!-- BUILD_JS -->', `<script type="module" src="/assets/build/${files[0]}"></script>`));
for (const { casePath, caseTitle, caseDescription, pageHtml, art } of [
  { casePath: 'case-studies/firelands-united', caseTitle: 'Firelands United Website Redesign Case Study | Twillful', caseDescription: 'A custom website for Firelands United, with reported growth of 780%+ in sessions. Explore the redesign, mobile experience, and ongoing partnership.', pageHtml: caseStudyHtml, art: 'firelands' },
  { casePath: 'case-studies/bluebird', caseTitle: 'Bluebird Website Redesign Case Study | Twillful', caseDescription: 'A custom Bluebird website with fresh food photography, simpler navigation, and reported growth of 220% in online ordering. Explore the redesign.', pageHtml: bluebirdCaseHtml, art: 'bluebird' },
  { casePath: 'case-studies/lakeside-laundromat', caseTitle: 'Lakeside Laundromat Website Redesign Case Study | Twillful', caseDescription: 'A modern single-page website for Lakeside Laundromat, with reported growth of 32% in foot traffic. Explore the redesign and ongoing partnership.', pageHtml: lakesideCaseHtml, art: 'lakeside' }
]) {

await mkdir(casePath, { recursive: true });


await writeFile(`${casePath}/index.html`, template
  .replace('<title>twillful</title>', `<title>${caseTitle}</title>`)
  .replace('Twillful is a web design agency turning websites into works of art for brands that want more attention.', caseDescription)
  .replace('<!-- BUILD_HTML -->', pageHtml)
  .replace('<!-- BUILD_PRELOADS -->', `<link rel="canonical" href="https://twillful.ooo/${casePath}/" />
  <meta property="og:title" content="${caseTitle}" />
  <meta property="og:description" content="${caseDescription}" />
  <meta property="og:type" content="article" />
  <meta property="og:url" content="https://twillful.ooo/${casePath}/" />
  <meta property="og:image" content="https://twillful.ooo/assets/case-studies/${art}-art.webp" />`)
  .replace('<!-- BUILD_CSS -->', `<link rel="stylesheet" href="/assets/build/${files[1]}" />`)
  .replace('<!-- BUILD_JS -->', `<script type="module" src="/assets/build/${files[0]}"></script>`));
}
// Only remove obsolete files owned by this build; preserve all other site assets.
for (const file of await readdir(output)) {
  if (/^app-[a-f0-9]{12}\.(js|css)$/.test(file) && !files.includes(file)) await unlink(path.join(output, file));
}
console.log(`Built ${files.join(', ')} for the existing GitHub Pages root.`);
