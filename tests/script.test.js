const test = require('node:test');
const assert = require('node:assert/strict');

const {
  getMissingRequiredAnswers,
  getRecommendations,
  initializeBouquetReveal,
  recommendationMarkup,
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
    this.cardStatus = { textContent: '' };
  }

  querySelectorAll(selector) {
    return selector === '.flower-card__button' ? this.buttons : [];
  }

  querySelector(selector) {
    if (selector === '#card-status') return this.cardStatus;
    if (selector.startsWith('#')) return this.details[selector.slice(1)] ?? null;
    return null;
  }
}

class FakeBouquetButton {
  constructor() {
    this.attributes = new Map([
      ['aria-controls', 'bouquet-details'],
      ['aria-expanded', 'false']
    ]);
    this.hint = { textContent: 'Open my bouquet' };
    this.listeners = {};
    this.focused = false;
    this.card = new FakeCard();
  }

  getAttribute(name) {
    return this.attributes.get(name) ?? null;
  }

  setAttribute(name, value) {
    this.attributes.set(name, String(value));
  }

  addEventListener(type, handler) {
    this.listeners[type] = handler;
  }

  click() {
    this.listeners.click?.();
  }

  querySelector(selector) {
    return selector === '[data-bouquet-hint]' ? this.hint : null;
  }

  closest(selector) {
    return selector === '.bouquet-card' ? this.card : null;
  }

  focus() {
    this.focused = true;
  }
}

class FakeBouquetDocument {
  constructor() {
    this.button = new FakeBouquetButton();
    this.details = { hidden: true };
    this.status = { textContent: '' };
    this.listeners = {};
  }

  querySelector(selector) {
    if (selector === '[data-bouquet-button]') return this.button;
    if (selector === '#bouquet-details') return this.details;
    if (selector === '[data-bouquet-status]') return this.status;
    return null;
  }

  addEventListener(type, handler) {
    this.listeners[type] = handler;
  }

  pressEscape() {
    this.listeners.keydown?.({ key: 'Escape' });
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

test('announces an opened card in its dedicated live region', () => {
  const documentObject = new FakeDocument();
  toggleFlowerCard(documentObject, documentObject.roseButton);

  assert.equal(documentObject.cardStatus.textContent, 'Rose opened.');
});

test('opens the personal bouquet and closes it with Escape', () => {
  assert.equal(typeof initializeBouquetReveal, 'function');

  const documentObject = new FakeBouquetDocument();
  initializeBouquetReveal(documentObject);
  documentObject.button.click();

  assert.equal(documentObject.button.getAttribute('aria-expanded'), 'true');
  assert.equal(documentObject.details.hidden, false);
  assert.equal(documentObject.button.hint.textContent, 'Close my bouquet');
  assert.equal(documentObject.status.textContent, 'Bouquet note opened.');

  documentObject.pressEscape();

  assert.equal(documentObject.button.getAttribute('aria-expanded'), 'false');
  assert.equal(documentObject.details.hidden, true);
  assert.equal(documentObject.button.hint.textContent, 'Open my bouquet');
  assert.equal(documentObject.status.textContent, 'Bouquet note closed.');
  assert.equal(documentObject.button.focused, true);
});

test('identifies an incomplete recommendation form', () => {
  assert.deepEqual(
    getMissingRequiredAnswers({ purpose: 'love', occasion: '', relationship: '', closeness: 'close' }),
    ['occasion', 'relationship']
  );
});

test('ranks and returns the three strongest flower matches', () => {
  const answers = {
    purpose: 'love',
    occasion: 'anniversary',
    relationship: 'partner',
    closeness: 'very-close',
    color: 'red',
    scent: 'fragrant'
  };

  const recommendations = getRecommendations(answers, flowers);

  assert.deepEqual(
    recommendations.map(({ flower, score }) => [flower.name, score]),
    [['Rose', 6], ['Peony', 5], ['Camellia', 5]]
  );
  assert.ok(recommendations.every((recommendation) => !('matches' in recommendation)));
});

test('renders each match as an illustration, name, and meaning', () => {
  const markup = recommendationMarkup({ flower: flowers[0], score: 4 });

  assert.match(markup, /class="recommendation-result"/);
  assert.match(markup, /images\/flowers\/rose\.png/);
  assert.match(markup, /<h3>Rose<\/h3>/);
  assert.match(markup, /Love and affection/);
  assert.equal((markup.match(/<p\b/g) ?? []).length, 1);
});
