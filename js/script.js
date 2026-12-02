'use strict';

function flowerCardMarkup(flower) {
  const occasions = flower.occasions.map((occasion) => `<li>${occasion}</li>`).join('');

  return `
    <article class="flower-card" data-flower-id="${flower.id}">
      <button
        class="flower-card__button"
        type="button"
        aria-expanded="false"
        aria-controls="${flower.id}-details"
      >
        <span class="flower-card__image-wrap">
          <img src="${flower.image}" alt="${flower.alt}" width="512" height="512">
        </span>
        <span class="flower-card__name">${flower.name}</span>
        <span class="flower-card__hint">Open this flower</span>
      </button>

      <div class="flower-card__details" id="${flower.id}-details" hidden>
        <dl>
          <div>
            <dt>Meaning</dt>
            <dd>${flower.meaning}</dd>
          </div>
          <div>
            <dt>What it symbolizes</dt>
            <dd>${flower.symbolism}</dd>
          </div>
          <div>
            <dt>Scent</dt>
            <dd>${flower.scent}</dd>
          </div>
        </dl>
        <div class="flower-card__occasions">
          <h3>Often chosen for</h3>
          <ul>${occasions}</ul>
        </div>
      </div>
    </article>
  `;
}

function displayFlowerCards(documentObject, flowerList) {
  const catalog = documentObject.querySelector('#flower-catalog');
  if (!catalog) return;

  catalog.innerHTML = flowerList.map(flowerCardMarkup).join('');

  const status = documentObject.querySelector('#filter-status');
  if (status) {
    status.textContent = `Showing ${flowerList.length} ${flowerList.length === 1 ? 'flower' : 'flowers'}.`;
  }
}

if (typeof document !== 'undefined' && typeof window !== 'undefined') {
  displayFlowerCards(document, window.FLORIE_FLOWERS || []);
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { displayFlowerCards, flowerCardMarkup };
}
