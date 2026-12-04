const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const projectRoot = path.resolve(__dirname, '..');
const pages = ['index.html', 'recommend.html'];
const cssPath = path.join(projectRoot, 'css', 'style.css');

function readPage(fileName) {
  return fs.readFileSync(path.join(projectRoot, fileName), 'utf8');
}

test('creates the catalog and recommendation pages', () => {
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
    assert.doesNotMatch(html, /href="docs\//);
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
