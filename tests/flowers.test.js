const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const flowerModulePath = path.resolve(__dirname, '..', 'js', 'flowers.js');

test('provides a complete 12 to 16 flower catalog', () => {
  if (!fs.existsSync(flowerModulePath)) {
    assert.fail('js/flowers.js is missing');
  }

  const { flowers } = require(flowerModulePath);
  const requiredNames = ['Rose', 'Tulip', 'Lily', 'Orchid', 'Peony', 'Daisy', 'Carnation', 'Chrysanthemum', 'Lotus', 'Camellia', 'Sunflower', 'Lavender'];
  const requiredFields = ['id', 'name', 'image', 'alt', 'meaning', 'symbolism', 'scent', 'occasions'];

  assert.ok(flowers.length >= 12 && flowers.length <= 16);
  assert.deepEqual(flowers.map((flower) => flower.name), requiredNames);

  for (const flower of flowers) {
    for (const field of requiredFields) {
      const value = flower[field];
      assert.ok(
        Array.isArray(value) ? value.length > 0 : String(value).trim().length > 0,
        `${flower.name} needs ${field}`
      );
    }
  }
});

test('uses a unique id for every flower', () => {
  if (!fs.existsSync(flowerModulePath)) {
    assert.fail('js/flowers.js is missing');
  }

  const { flowers } = require(flowerModulePath);
  const ids = flowers.map((flower) => flower.id);

  assert.equal(new Set(ids).size, ids.length);
});
