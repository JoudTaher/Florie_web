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

test('loads the shared CSS and JavaScript on both pages', () => {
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

test('keeps useful footer navigation without publishing local documentation', () => {
  for (const fileName of pages) {
    const html = readPage(fileName);
    assert.match(html, /<nav\b[^>]*class="footer-nav"/);
    assert.match(html, /href="index\.html"/);
    assert.match(html, /href="recommend\.html"/);
    assert.match(html, /href="bouquet\.html"/);
    assert.doesNotMatch(html, /href="docs\//);
  }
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

test('defines a serif interface and no text smaller than 14 pixels', () => {
  const css = fs.readFileSync(cssPath, 'utf8');
  const remSizes = [...css.matchAll(/font-size:\s*([0-9.]+)rem/g)].map((match) => Number(match[1]));

  assert.match(css, /--serif-font:/);
  assert.match(css, /font-family:\s*var\(--serif-font\)/);
  assert.ok(remSizes.length > 0);
  assert.ok(remSizes.every((size) => size >= 0.875), `found text below 14px: ${remSizes.filter((size) => size < 0.875)}`);
});

test('lets an opened flower button shrink so its note stays visible', () => {
  const css = fs.readFileSync(cssPath, 'utf8');

  assert.match(
    css,
    /\.flower-card--open\s+\.flower-card__button\s*\{[^}]*height:\s*auto;/s
  );
});
