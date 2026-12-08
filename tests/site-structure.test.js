const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const projectRoot = path.resolve(__dirname, '..');
const pages = ['index.html', 'recommend.html', 'bouquet.html'];
const cssPath = path.join(projectRoot, 'css', 'style.css');

function readPage(fileName) {
  return fs.readFileSync(path.join(projectRoot, fileName), 'utf8');
}

test('creates the catalog, recommendation, and personal bouquet pages', () => {
  for (const fileName of pages) {
    assert.equal(
      fs.existsSync(path.join(projectRoot, fileName)),
      true,
      `${fileName} should exist`
    );
  }
});

test('loads the shared CSS and JavaScript on all pages', () => {
  for (const fileName of pages) {
    const html = readPage(fileName);

    assert.match(html, /href="css\/style\.css"/);
    assert.match(html, /src="js\/script\.js"/);
  }
});

test('gives each page one main heading and a main content area', () => {
  for (const fileName of pages) {
    const html = readPage(fileName);
    const headingCount = (html.match(/<h1\b/gi) ?? []).length;

    assert.equal(headingCount, 1, `${fileName} should have one h1`);
    assert.match(html, /<main\b[^>]*id="main-content"/i);
  }
});

test('keeps page copy flowing without artificial divider headings', () => {
  const catalog = readPage('index.html');
  const recommendation = readPage('recommend.html');

  assert.doesNotMatch(catalog, /class="eyebrow"/);
  assert.doesNotMatch(recommendation, /class="eyebrow"|matching-note|question-group/);
  assert.doesNotMatch(recommendation, />\s*[1-4]\.\s/);
});

test('uses the compact paired-field recommendation form', () => {
  const recommendation = readPage('recommend.html');
  const rowCount = (recommendation.match(/class="form-row"/g) ?? []).length;

  assert.match(recommendation, /<form\b[^>]*class="form-surface"/);
  assert.equal(rowCount, 4);
  assert.match(recommendation, /class="matching-explanation"/);
  assert.match(recommendation, /Age and gender are optional context and do not change your matches\./);
});

test('keeps the wordmark and navigation in the header while artwork joins the main intro', () => {
  const headerArtworkPath = path.join(projectRoot, 'images', 'brand', 'flower.avif');
  const faviconPath = path.join(projectRoot, 'images', 'brand', 'favicon.png');

  assert.equal(fs.existsSync(headerArtworkPath), true, 'the header artwork should exist locally');
  assert.equal(fs.existsSync(faviconPath), true, 'the favicon should exist locally');

  for (const fileName of pages) {
    const html = readPage(fileName);
    assert.match(html, /rel="icon"[^>]*href="images\/brand\/favicon\.png"/);
    assert.match(
      html,
      /<header\b[^>]*class="site-header"[^>]*>[\s\S]*class="wordmark"[^>]*>Florie<\/a>[\s\S]*<nav\b[^>]*aria-label="Main navigation"[\s\S]*<\/header>/
    );
    assert.match(
      html,
      /class="brand-lockup"[^>]*>[\s\S]*class="brand-flower"[^>]*>[\s\S]*src="images\/brand\/flower\.avif"[\s\S]*class="wordmark"[^>]*>Florie<\/a>/
    );
    assert.doesNotMatch(
      html,
      /<header\b[^>]*class="site-header"[^>]*>[\s\S]*class="header-art"[\s\S]*<\/header>/
    );
    assert.match(
      html,
      /<main\b[^>]*id="main-content"[^>]*>[\s\S]*<section\b[^>]*class="intro[^"]*"[^>]*>[\s\S]*class="header-art"[^>]*>[\s\S]*src="images\/brand\/flower\.avif"[\s\S]*class="intro__copy"[\s\S]*<h1\b/
    );
  }
});

test('lays out the top header in one row and the intro artwork beside its copy', () => {
  const css = fs.readFileSync(cssPath, 'utf8');

  assert.match(
    css,
    /\.site-header\s*\{[^}]*display:\s*flex;[^}]*align-items:\s*center;[^}]*justify-content:\s*space-between;/s
  );
  assert.match(css, /\.brand-lockup\s*\{[^}]*position:\s*relative;[^}]*display:\s*flex;/s);
  assert.match(
    css,
    /\.brand-flower\s*\{[^}]*position:\s*absolute;[^}]*pointer-events:\s*none;/s
  );
  assert.match(
    css,
    /\.intro\s*\{[^}]*display:\s*grid;[^}]*grid-template-columns:[^;]+;[^}]*gap:\s*clamp\(2rem,\s*8vw,\s*8rem\);/s
  );
  assert.match(
    css,
    /\.intro__copy\s*\{[^}]*display:\s*flex;[^}]*min-width:\s*0;[^}]*max-width:\s*32rem;[^}]*flex-direction:\s*column;[^}]*align-items:\s*flex-end;[^}]*justify-self:\s*end;[^}]*text-align:\s*right;/s
  );
});

test('uses the complete understated footer without publishing local documentation', () => {
  for (const fileName of pages) {
    const html = readPage(fileName);
    assert.doesNotMatch(html, /about-florie/i);
    assert.match(html, /An exploration of flowers and their meanings\./);
    assert.match(html, /<nav\b[^>]*class="footer-nav"/);
    assert.match(html, /href="index\.html">Collection<\/a>/);
    assert.match(html, /href="recommend\.html">Find a flower<\/a>/);
    assert.match(html, /href="bouquet\.html">My bouquet<\/a>/);
    assert.doesNotMatch(html, /About Florie/);
    assert.match(html, /© 2026 Florie/);
    assert.match(html, /Designed by Joud Taher/);
    assert.doesNotMatch(html, /href="docs\//);
  }
});

test('reveals the skip link clearly when keyboard focus reaches it', () => {
  const css = fs.readFileSync(cssPath, 'utf8');

  assert.match(
    css,
    /\.skip-link\s*\{[^}]*position:\s*fixed;[^}]*opacity:\s*0;[^}]*transform:\s*translateY\(-160%\);/s
  );
  assert.match(
    css,
    /\.skip-link:focus,\s*\.skip-link:focus-visible\s*\{[^}]*opacity:\s*1;[^}]*transform:\s*translateY\(0\);/s
  );
});

test('removes redundant catalog filters and gives the flowers more room', () => {
  const catalog = readPage('index.html');
  const script = fs.readFileSync(path.join(projectRoot, 'js', 'script.js'), 'utf8');
  const css = fs.readFileSync(cssPath, 'utf8');

  assert.doesNotMatch(catalog, /catalog-filters|meaning-filter|occasion-filter|filter-status/);
  assert.doesNotMatch(script, /function (filterFlowers|filterSummary|initializeFilters)\b/);
  assert.match(css, /\.flower-grid\s*\{[^}]*grid-template-columns:\s*1fr;/s);
  assert.match(css, /@media \(min-width:\s*34rem\)[\s\S]*?\.flower-grid\s*\{[^}]*repeat\(2,/s);
  assert.match(css, /@media \(min-width:\s*48rem\)[\s\S]*?\.flower-grid\s*\{[^}]*repeat\(3,/s);
  assert.doesNotMatch(css, /repeat\(4,\s*minmax\(0,\s*1fr\)\)/);
});

test('keeps an opened flower inside its two catalog columns at tablet widths', () => {
  const css = fs.readFileSync(cssPath, 'utf8');

  assert.match(
    css,
    /\.flower-card--open\s*\{[^}]*grid-template-columns:\s*minmax\(0,\s*0\.85fr\)\s+minmax\(0,\s*1\.15fr\);/s
  );
});

test('builds the personal bouquet as an accessible disclosure with local artwork', () => {
  const bouquetPath = path.join(projectRoot, 'bouquet.html');
  const artworkPath = path.join(projectRoot, 'images', 'bouquets', 'my-bouquet.png');
  const texturePath = path.join(projectRoot, 'images', 'Background', 'texture_Background.png');

  assert.equal(fs.existsSync(bouquetPath), true, 'bouquet.html should exist');
  assert.equal(fs.existsSync(artworkPath), true, 'the bouquet artwork should exist locally');
  assert.equal(fs.existsSync(texturePath), true, 'the CSSmatic paper texture should exist locally');

  const bouquet = readPage('bouquet.html');
  const css = fs.readFileSync(cssPath, 'utf8');

  assert.match(bouquet, /src="images\/bouquets\/my-bouquet\.png"/);
  assert.match(bouquet, /<button\b[^>]*data-bouquet-button[^>]*aria-expanded="false"[^>]*aria-controls="bouquet-details"/s);
  assert.match(bouquet, /id="bouquet-details"[^>]*data-bouquet-details[^>]*hidden/);
  assert.match(css, /images\/Background\/texture_Background\.png/);
});

test('keeps the page white and places the paper texture on content surfaces', () => {
  const css = fs.readFileSync(cssPath, 'utf8');

  assert.match(css, /--page:\s*#fff;/);
  assert.match(css, /body\s*\{[^}]*background:\s*var\(--page\);/s);

  for (const selector of ['flower-card', 'form-surface', 'recommendation-card', 'bouquet-card']) {
    assert.match(
      css,
      new RegExp(`\\.${selector}\\s*\\{[^}]*texture_Background\\.png`, 's'),
      `${selector} should use the local paper texture`
    );
  }
});

test('defines a serif interface and no visible text smaller than 16 pixels', () => {
  const css = fs.readFileSync(cssPath, 'utf8');
  const remSizes = [...css.matchAll(/font-size:\s*([0-9.]+)rem/g)].map((match) => Number(match[1]));

  assert.match(css, /--serif-font:/);
  assert.match(css, /font-family:\s*var\(--serif-font\)/);
  assert.match(css, /html\s*\{[^}]*font-size:\s*clamp\(1rem,[^,]+,\s*1\.25rem\);/s);
  assert.ok(remSizes.length > 0);
  assert.ok(remSizes.every((size) => size >= 1), `found text below 16px: ${remSizes.filter((size) => size < 1)}`);
});

test('lets an opened flower button shrink so its note stays visible', () => {
  const css = fs.readFileSync(cssPath, 'utf8');

  assert.match(
    css,
    /\.flower-card--open\s+\.flower-card__button\s*\{[^}]*height:\s*auto;/s
  );
});
