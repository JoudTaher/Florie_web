const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const projectRoot = path.resolve(__dirname, '..');
const pages = ['index.html', 'recommend.html', 'bouquet.html'];
const css = fs.readFileSync(path.join(projectRoot, 'css', 'style.css'), 'utf8');
const script = fs.readFileSync(path.join(projectRoot, 'js', 'script.js'), 'utf8');

function readPage(fileName) {
  return fs.readFileSync(path.join(projectRoot, fileName), 'utf8');
}

test('provides all three pages with their shared assets', () => {
  for (const fileName of pages) {
    assert.equal(fs.existsSync(path.join(projectRoot, fileName)), true, `${fileName} should exist`);

    const html = readPage(fileName);
    assert.match(html, /href="css\/style\.css\?v=2"/);
    assert.match(html, /src="js\/script\.js(?:\?v=\d+)?"/);
    assert.match(html, /rel="icon"[^>]*href="images\/brand\/favicon\.png"/);
  }
});

test('uses one main heading and a labelled main region on every page', () => {
  for (const fileName of pages) {
    const html = readPage(fileName);
    assert.equal((html.match(/<h1\b/gi) ?? []).length, 1, `${fileName} should have one h1`);
    assert.match(html, /<main\b[^>]*id="main-content"/i);
  }
});

test('uses the shared Florie header and footer on every page', () => {
  for (const fileName of pages) {
    const html = readPage(fileName);

    assert.match(html, /class="wordmark"[^>]*>Florie<\/a>/);
    assert.match(html, /<nav\b[^>]*aria-label="Main navigation"/);
    assert.match(html, /href="index\.html"[^>]*>Collection<\/a>/);
    assert.match(html, /href="recommend\.html"[^>]*>Find a flower<\/a>/);
    assert.match(html, /href="bouquet\.html"[^>]*>My bouquet<\/a>/);
    assert.match(html, /An exploration of flowers and their meanings\./);
    assert.match(html, /© 2026 Florie/);
    assert.match(html, /Designed by Joud Taher/);
  }
});

test('uses Cormorant Garamond, DM Sans, and readable text sizes', () => {
  const remSizes = [...css.matchAll(/font-size:\s*([0-9.]+)rem/g)].map((match) => Number(match[1]));
  const numericWeights = [...css.matchAll(/font-weight:\s*(\d+)/g)].map((match) => Number(match[1]));

  for (const fileName of pages) {
    assert.match(
      readPage(fileName),
      /family=Cormorant\+Garamond:wght@400&amp;family=DM\+Sans:wght@400;500/
    );
  }

  assert.match(css, /--heading-font:\s*'Cormorant Garamond',\s*Georgia,\s*serif;/);
  assert.match(css, /--body-font:\s*'DM Sans',\s*Arial,\s*sans-serif;/);
  assert.match(css, /--script-font:\s*'Snell Roundhand'/);
  assert.match(css, /html\s*\{[^}]*font-size:\s*clamp\(1rem,[^,]+,\s*1\.25rem\);/s);
  assert.ok(remSizes.every((size) => size >= 1), `found text below 16px: ${remSizes.filter((size) => size < 1)}`);
  assert.ok(numericWeights.every((weight) => weight <= 500));
});

test('lays out the flower collection with a responsive CSS Grid', () => {
  assert.match(css, /\.flower-grid\s*\{[^}]*display:\s*grid;[^}]*grid-template-columns:\s*1fr;/s);
  assert.match(css, /@media \(min-width:\s*34rem\)[\s\S]*?\.flower-grid\s*\{[^}]*repeat\(2,/s);
  assert.match(css, /@media \(min-width:\s*48rem\)[\s\S]*?\.flower-grid\s*\{[^}]*repeat\(3,/s);
  assert.match(css, /\.flower-card--open\s*\{[^}]*grid-template-columns:\s*minmax\(0,\s*0\.85fr\)\s+minmax\(0,\s*1\.15fr\);/s);
  assert.match(css, /\.flower-card--open\s+\.flower-card__button\s*\{[^}]*height:\s*auto;/s);
});

test('keeps the editorial catalog intro balanced on desktop and readable on mobile', () => {
  const catalog = readPage('index.html');

  assert.match(catalog, /class="intro intro--catalog"/);
  assert.match(catalog, /<h1 id="catalog-heading">Flowers have something to say\.<\/h1>/);
  assert.match(css, /\.intro--catalog h1\s*\{[^}]*width:\s*100%;[^}]*text-wrap:\s*balance;/s);
  assert.match(css, /\.intro--catalog\s*\{[^}]*width:\s*calc\(100vw - 2rem\);[^}]*padding-inline:/s);
  assert.match(
    css,
    /@media \(max-width:\s*47\.99rem\)[\s\S]*?\.intro--catalog\s*\{[^}]*width:\s*100%;[^}]*margin-left:\s*0;/s
  );
});

test('uses the current concise recommendation form copy and eight labelled controls', () => {
  const recommendation = readPage('recommend.html');
  const labelledSelects = [...recommendation.matchAll(/<label for="([^"]+)">[\s\S]*?<select id="([^"]+)"/g)];

  assert.match(recommendation, /<h1[^>]*>Find the right flowers\.<\/h1>/);
  assert.match(recommendation, /For someone, for an occasion, or simply because\./);
  assert.match(recommendation, /<button[^>]*>Find my flowers<\/button>/);
  assert.match(recommendation, /<h2[^>]*>Your flower selection<\/h2>/);
  assert.equal((recommendation.match(/class="form-row"/g) ?? []).length, 4);
  assert.equal(labelledSelects.length, 8);

  for (const match of labelledSelects) {
    assert.equal(match[1], match[2], `label for ${match[1]} should match its select id`);
  }

  for (const id of ['relationship', 'closeness', 'purpose', 'occasion']) {
    assert.match(recommendation, new RegExp(`<select id="${id}"[^>]*required`));
  }

  assert.match(recommendation, /id="recommendation-results"[^>]*aria-live="polite"/);
});

test('centers three recommendation illustrations in one horizontal row', () => {
  assert.match(script, /<article class="recommendation-result">/);
  assert.match(
    css,
    /\[data-results-list\]\s*\{[^}]*max-width:\s*52rem;[^}]*grid-template-columns:\s*repeat\(3,\s*minmax\(0,\s*1fr\)\);[^}]*margin-inline:\s*auto;[^}]*text-align:\s*center;/s
  );
  assert.match(
    css,
    /\.recommendation-result\s*\{[^}]*display:\s*flex;[^}]*flex-direction:\s*column;[^}]*align-items:\s*center;[^}]*background:\s*transparent;[^}]*border:\s*0;[^}]*box-shadow:\s*none;/s
  );
  assert.match(
    css,
    /@media \(max-width:\s*47\.99rem\)[\s\S]*?\.recommendation-result img\s*\{[^}]*width:\s*min\(100%,\s*6rem\);/s
  );
});

test('builds the personal bouquet as an accessible disclosure', () => {
  const bouquet = readPage('bouquet.html');

  assert.equal(fs.existsSync(path.join(projectRoot, 'images', 'bouquets', 'my-bouquet.png')), true);
  assert.match(bouquet, /src="images\/bouquets\/my-bouquet\.png"/);
  assert.match(bouquet, /<button\b[^>]*data-bouquet-button[^>]*aria-expanded="false"[^>]*aria-controls="bouquet-details"/s);
  assert.match(bouquet, /id="bouquet-details"[^>]*data-bouquet-details[^>]*hidden/);
  assert.match(css, /\.bouquet-section\s*\{[^}]*align-items:\s*center;[^}]*text-align:\s*center;/s);
});

test('uses valid neutral containers for the catalog and bouquet card', () => {
  const catalog = readPage('index.html');
  const bouquet = readPage('bouquet.html');

  assert.match(catalog, /<div id="flower-catalog" class="flower-grid" tabindex="-1"><\/div>/);
  assert.match(bouquet, /<div class="bouquet-card">[\s\S]*?<\/div>\s*<\/section>/);
  assert.doesNotMatch(bouquet, /<article class="bouquet-card">/);
});

test('uses a white page with paper texture on the interactive content surfaces', () => {
  assert.match(css, /--page:\s*#fff;/);
  assert.match(css, /body\s*\{[^}]*background:\s*var\(--page\);/s);

  for (const selector of ['flower-card', 'form-surface', 'bouquet-card']) {
    assert.match(css, new RegExp(`\\.${selector}\\s*\\{[^}]*texture_Background\\.png`, 's'));
  }
});

test('uses Flexbox and media queries for the shared mobile layout', () => {
  assert.match(css, /\.site-header\s*\{[^}]*display:\s*flex;[^}]*justify-content:\s*space-between;/s);
  assert.match(css, /\.form-row\s*\{[^}]*display:\s*flex;/s);
  assert.match(css, /\.footer-links\s*\{[^}]*display:\s*flex;/s);
  assert.match(css, /@media \(max-width:\s*47\.99rem\)[\s\S]*?\.site-header\s*\{[^}]*flex-direction:\s*column;/s);
  assert.match(css, /@media \(max-width:\s*47\.99rem\)[\s\S]*?\.form-row\s*\{[^}]*flex-direction:\s*column;/s);
  assert.match(css, /@media \(max-width:\s*47\.99rem\)[\s\S]*?\.primary-button\s*\{[^}]*width:\s*100%;/s);
});

test('keeps shared navigation links usable on narrow phones', () => {
  assert.match(css, /\.nav-list a\s*\{[^}]*min-height:\s*2\.75rem;/s);
  assert.match(css, /\.footer-nav a\s*\{[^}]*min-height:\s*2\.75rem;/s);
  assert.match(
    css,
    /@media \(max-width:\s*47\.99rem\)[\s\S]*?\.nav-list\s*\{[^}]*flex-wrap:\s*nowrap;[^}]*gap:\s*0\.5rem;/s
  );
});

test('provides page-specific skip links with a visible focus state', () => {
  const expectations = [
    ['index.html', '#flower-catalog', 'Skip to catalog'],
    ['recommend.html', '#recommendation-form', 'Skip to form'],
    ['bouquet.html', '#chosen-bouquet', 'Skip to bouquet']
  ];

  for (const [fileName, target, text] of expectations) {
    const html = readPage(fileName);
    const id = target.slice(1);
    assert.match(html, new RegExp(`class="skip-link" href="${target}">${text}<\\/a>`));
    assert.match(html, new RegExp(`id="${id}"[^>]*tabindex="-1"`));
  }

  assert.match(css, /\.skip-link\s*\{[^}]*position:\s*fixed;[^}]*opacity:\s*0;[^}]*transform:\s*translateY\(-160%\);/s);
  assert.match(css, /\.skip-link:focus,[\s\S]*?\.skip-link:focus-visible\s*\{[^}]*opacity:\s*1;[^}]*transform:\s*translateY\(0\);/s);
  assert.match(css, /@media \(prefers-reduced-motion:\s*reduce\)/);
});
