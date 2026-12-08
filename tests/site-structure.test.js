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

test('uses understated copy in the compact paired-field recommendation form', () => {
  const recommendation = readPage('recommend.html');
  const rowCount = (recommendation.match(/class="form-row"/g) ?? []).length;

  assert.match(recommendation, /<form\b[^>]*class="form-surface"/);
  assert.equal(rowCount, 4);
  assert.match(recommendation, /<h1[^>]*>Find the right flowers\.<\/h1>/);
  assert.match(recommendation, /For someone, for an occasion, or simply because\./);
  assert.match(recommendation, /<button[^>]*>Find my flowers<\/button>/);
  assert.match(recommendation, /<h2[^>]*>Your flower selection<\/h2>/);
  assert.doesNotMatch(
    recommendation,
    /\(optional\)|Tell Florie|Florie compares|Show me three flowers|matching-explanation|context-note/i
  );
});

test('keeps the recommendation form labelled, required where needed, and keyboard friendly', () => {
  const recommendation = readPage('recommend.html');
  const labelledSelects = [...recommendation.matchAll(/<label for="([^"]+)">[\s\S]*?<select id="([^"]+)"/g)];

  assert.equal(labelledSelects.length, 8);
  for (const match of labelledSelects) {
    assert.equal(match[1], match[2], `label for ${match[1]} should match its select id`);
  }

  for (const id of ['relationship', 'closeness', 'purpose', 'occasion']) {
    assert.match(recommendation, new RegExp(`<select id="${id}"[^>]*required`));
  }

  assert.match(recommendation, /id="recommendation-results"[^>]*aria-live="polite"/);
});

test('balances the catalog title and defines deliberate mobile layouts', () => {
  const css = fs.readFileSync(cssPath, 'utf8');

  assert.match(
    css,
    /\.intro--catalog h1\s*\{[^}]*width:\s*100%;[^}]*max-width:\s*none;[^}]*text-wrap:\s*balance;/s
  );
  assert.match(
    css,
    /@media \(max-width:\s*47\.99rem\)[\s\S]*?\.site-header\s*\{[^}]*flex-direction:\s*column;/s
  );
  assert.match(
    css,
    /@media \(max-width:\s*47\.99rem\)[\s\S]*?\.intro--catalog\s*\{[^}]*width:\s*100%;[^}]*margin-left:\s*0;/s
  );
  assert.match(
    css,
    /@media \(max-width:\s*47\.99rem\)[\s\S]*?\.form-row\s*\{[^}]*flex-direction:\s*column;/s
  );
  assert.match(
    css,
    /@media \(max-width:\s*47\.99rem\)[\s\S]*?\.recommendation-card\s*\{[^}]*flex-direction:\s*column;/s
  );
});

test('keeps the Florie wordmark in the header and decorative artwork out of every page body', () => {
  const faviconPath = path.join(projectRoot, 'images', 'brand', 'favicon.png');

  assert.equal(fs.existsSync(faviconPath), true, 'the favicon should exist locally');

  for (const fileName of pages) {
    const html = readPage(fileName);
    assert.match(html, /rel="icon"[^>]*href="images\/brand\/favicon\.png"/);
    assert.match(
      html,
      /<header\b[^>]*class="site-header"[^>]*>[\s\S]*class="wordmark"[^>]*>Florie<\/a>[\s\S]*<nav\b[^>]*aria-label="Main navigation"[\s\S]*<\/header>/
    );
    assert.doesNotMatch(
      html,
      /<main\b[^>]*id="main-content"[^>]*>[\s\S]*src="images\/brand\/flower\.avif"[\s\S]*<\/main>/
    );
  }
});

test('lays out the desktop header in one row and keeps the body intro text-only', () => {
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
    /\.intro\s*\{[^}]*display:\s*flex;[^}]*justify-content:\s*flex-end;/s
  );
  assert.doesNotMatch(css, /\.header-art\b/);
  assert.match(
    css,
    /\.intro__copy\s*\{[^}]*display:\s*flex;[^}]*min-width:\s*0;[^}]*max-width:\s*32rem;[^}]*flex-direction:\s*column;[^}]*align-items:\s*flex-end;[^}]*margin-left:\s*auto;[^}]*text-align:\s*right;/s
  );
});

test('puts the catalog intro at the far right and centers the form and bouquet pages', () => {
  const css = fs.readFileSync(cssPath, 'utf8');
  const catalog = readPage('index.html');
  const recommendation = readPage('recommend.html');
  const bouquet = readPage('bouquet.html');

  assert.match(catalog, /<section\b[^>]*class="intro intro--catalog"/);
  assert.match(recommendation, /<section\b[^>]*class="intro intro--centered"/);
  assert.match(bouquet, /<section\b[^>]*class="intro intro--centered"/);
  assert.match(
    css,
    /\.intro--catalog\s*\{[^}]*width:\s*calc\(100vw - 2rem\);[^}]*margin-left:\s*calc\(50% - 50vw \+ 1rem\);[^}]*padding-inline:\s*clamp\(1rem,\s*6vw,\s*8rem\);/s
  );
  assert.match(
    css,
    /\.intro--centered\s+\.intro__copy\s*\{[^}]*align-items:\s*center;[^}]*margin-inline:\s*auto;[^}]*text-align:\s*center;/s
  );
  assert.match(css, /\.form-section\s*\{[^}]*max-width:\s*56rem;[^}]*margin-inline:\s*auto;/s);
  assert.match(
    css,
    /\.bouquet-section\s*\{[^}]*display:\s*flex;[^}]*flex-direction:\s*column;[^}]*align-items:\s*center;[^}]*text-align:\s*center;/s
  );
  assert.match(
    css,
    /\.catalog-section\s+\.section-heading\s+h2\s*\{[^}]*font-size:\s*clamp\(1\.5rem,[^,]+,\s*1\.9rem\);/s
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
  const catalog = readPage('index.html');
  const recommendation = readPage('recommend.html');
  const bouquet = readPage('bouquet.html');

  assert.match(catalog, /class="skip-link" href="#flower-catalog">Skip to catalog<\/a>/);
  assert.match(catalog, /id="flower-catalog"[^>]*tabindex="-1"/);
  assert.match(recommendation, /class="skip-link" href="#recommendation-form">Skip to form<\/a>/);
  assert.match(recommendation, /id="recommendation-form"[^>]*tabindex="-1"/);
  assert.match(bouquet, /class="skip-link" href="#chosen-bouquet">Skip to bouquet<\/a>/);
  assert.match(bouquet, /id="chosen-bouquet"[^>]*tabindex="-1"/);

  assert.match(
    css,
    /\.skip-link\s*\{[^}]*position:\s*fixed;[^}]*opacity:\s*0;[^}]*transform:\s*translateY\(-160%\);/s
  );
  assert.match(
    css,
    /\.skip-link:focus,\s*\.skip-link:focus-visible\s*\{[^}]*opacity:\s*1;[^}]*transform:\s*translateY\(0\);/s
  );
});

test('uses Cormorant Garamond headings and DM Sans body copy', () => {
  const css = fs.readFileSync(cssPath, 'utf8');
  const numericWeights = [...css.matchAll(/font-weight:\s*(\d+)/g)].map((match) => Number(match[1]));

  for (const fileName of pages) {
    const html = readPage(fileName);
    assert.match(
      html,
      /href="https:\/\/fonts\.googleapis\.com\/css2\?family=Cormorant\+Garamond:wght@400&amp;family=DM\+Sans:wght@400;500&amp;display=swap"/
    );
  }

  assert.match(css, /--heading-font:\s*'Cormorant Garamond',\s*Georgia,\s*serif;/);
  assert.match(css, /--body-font:\s*'DM Sans',\s*Arial,\s*sans-serif;/);
  assert.match(css, /--script-font:\s*'Snell Roundhand'/);
  assert.match(css, /html\s*\{[^}]*font-family:\s*var\(--body-font\);/s);
  assert.match(css, /h1\s*\{[^}]*font-family:\s*var\(--heading-font\);[^}]*font-weight:\s*400;/s);
  assert.match(css, /h2\s*\{[^}]*font-family:\s*var\(--heading-font\);[^}]*font-weight:\s*400;/s);
  assert.ok(numericWeights.every((weight) => weight <= 500), 'DM Sans text should use only weights 400–500');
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

test('defines the requested font system and no visible text smaller than 16 pixels', () => {
  const css = fs.readFileSync(cssPath, 'utf8');
  const remSizes = [...css.matchAll(/font-size:\s*([0-9.]+)rem/g)].map((match) => Number(match[1]));

  assert.match(css, /--heading-font:/);
  assert.match(css, /--body-font:/);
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
