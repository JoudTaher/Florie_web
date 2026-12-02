const test = require('node:test');
const assert = require('node:assert/strict');

const { toggleFlowerCard } = require('../js/script.js');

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
    this.status = { textContent: '' };
  }

  querySelectorAll(selector) {
    return selector === '.flower-card__button' ? this.buttons : [];
  }

  querySelector(selector) {
    if (selector === '#filter-status') return this.status;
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
