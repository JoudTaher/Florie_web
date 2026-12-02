const test = require('node:test');
const assert = require('node:assert/strict');

const {
  filterFlowers,
  filterSummary,
  getMissingRequiredAnswers,
  getRecommendations,
  toggleFlowerCard
} = require('../js/script.js');
const { flowers } = require('../js/flowers.js');

class FakeCard {
  constructor() {
    this.classes = new Set();
    this.classList = {
      toggle: (name, force) => {
        if (force) this.classes.add(name);
        else this.classes.delete(name);
      }
    };
  }
}

class FakeButton {
  constructor(id, name) {
    this.attributes = new Map([
      ['aria-controls', `${id}-details`],
      ['aria-expanded', 'false']
    ]);
    this.flowerName = name;
    this.hint = { textContent: 'Open this flower' };
    this.card = new FakeCard();
  }

  getAttribute(name) {
    return this.attributes.get(name) ?? null;
  }

  setAttribute(name, value) {
    this.attributes.set(name, String(value));
  }

  querySelector(selector) {
    return selector === '.flower-card__hint' ? this.hint : null;
  }

  closest(selector) {
    return selector === '.flower-card' ? this.card : null;
  }
}

class FakeDocument {
  constructor() {
    this.roseButton = new FakeButton('rose', 'Rose');
    this.tulipButton = new FakeButton('tulip', 'Tulip');
    this.buttons = [this.roseButton, this.tulipButton];
    this.details = {
      'rose-details': { hidden: true },
      'tulip-details': { hidden: true }
    };
    this.status = { textContent: 'Showing all 13 flowers.' };
    this.cardStatus = { textContent: '' };
  }

  querySelectorAll(selector) {
    return selector === '.flower-card__button' ? this.buttons : [];
  }

  querySelector(selector) {
    if (selector === '#filter-status') return this.status;
    if (selector === '#card-status') return this.cardStatus;
    if (selector.startsWith('#')) return this.details[selector.slice(1)] ?? null;
    return null;
  }
}

test('opens a flower card and exposes its details', () => {
  assert.equal(typeof toggleFlowerCard, 'function');

  const documentObject = new FakeDocument();
  toggleFlowerCard(documentObject, documentObject.roseButton);

  assert.equal(documentObject.roseButton.getAttribute('aria-expanded'), 'true');
  assert.equal(documentObject.details['rose-details'].hidden, false);
});

test('opening another flower closes the first card', () => {
  assert.equal(typeof toggleFlowerCard, 'function');

  const documentObject = new FakeDocument();
  toggleFlowerCard(documentObject, documentObject.roseButton);
  toggleFlowerCard(documentObject, documentObject.tulipButton);

  assert.equal(documentObject.roseButton.getAttribute('aria-expanded'), 'false');
  assert.equal(documentObject.details['rose-details'].hidden, true);
  assert.equal(documentObject.tulipButton.getAttribute('aria-expanded'), 'true');
  assert.equal(documentObject.details['tulip-details'].hidden, false);
});

test('announces a card without replacing the visible filter count', () => {
  const documentObject = new FakeDocument();
  toggleFlowerCard(documentObject, documentObject.roseButton);

  assert.equal(documentObject.status.textContent, 'Showing all 13 flowers.');
  assert.equal(documentObject.cardStatus.textContent, 'Rose opened.');
});

test('filters flowers by meaning and occasion', () => {
  assert.deepEqual(
    filterFlowers(flowers, 'gratitude', 'all').map((flower) => flower.name),
    ['Rose', 'Daisy', 'Carnation', 'Camellia', 'Sunflower']
  );

  assert.deepEqual(
    filterFlowers(flowers, 'all', 'sympathy').map((flower) => flower.name),
    ['Lily', 'Chrysanthemum', 'Lavender', 'Hyacinth']
  );
});

test('describes a zero-result filter clearly', () => {
  assert.equal(filterSummary([], 12), 'No flowers match those filters. Try another combination.');
});

test('identifies an incomplete recommendation form', () => {
  assert.deepEqual(
    getMissingRequiredAnswers({ purpose: 'love', occasion: '', relationship: '', closeness: 'close' }),
    ['occasion', 'relationship']
  );
});

test('returns three explained recommendations from completed answers', () => {
  const answers = {
    purpose: 'love',
    occasion: 'anniversary',
    relationship: 'partner',
    closeness: 'very-close',
    color: 'red',
    scent: 'fragrant'
  };

  const recommendations = getRecommendations(answers, flowers);

  assert.equal(recommendations.length, 3);
  assert.equal(recommendations[0].flower.name, 'Rose');
  assert.ok(recommendations[0].matches.includes('expresses love'));
  assert.ok(recommendations[0].matches.includes('fits an anniversary'));
  assert.ok(recommendations[0].matches.includes('matches a red color preference'));
});
