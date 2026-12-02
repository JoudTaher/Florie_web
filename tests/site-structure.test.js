const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const projectRoot = path.resolve(__dirname, '..');
const pages = ['index.html', 'recommend.html'];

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
