'use strict';

function flowerCardMarkup(flower) {
  const occasions = flower.occasions.map((occasion) => `<li>${occasion}</li>`).join('');

  return `
    <article class="flower-card" data-flower-id="${flower.id}">
      <button
        class="flower-card__button"
        type="button"
        data-flower-name="${flower.name}"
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

function setFlowerCardState(documentObject, button, isOpen) {
  const detailsId = button.getAttribute('aria-controls');
  const details = detailsId ? documentObject.querySelector(`#${detailsId}`) : null;
  const card = button.closest?.('.flower-card');
  const hint = button.querySelector?.('.flower-card__hint');

  button.setAttribute('aria-expanded', String(isOpen));
  if (details) details.hidden = !isOpen;
  if (card) card.classList.toggle('flower-card--open', isOpen);
  if (hint) hint.textContent = isOpen ? 'Close this flower' : 'Open this flower';
}

function toggleFlowerCard(documentObject, selectedButton) {
  const shouldOpen = selectedButton.getAttribute('aria-expanded') !== 'true';

  for (const button of documentObject.querySelectorAll('.flower-card__button')) {
    setFlowerCardState(documentObject, button, false);
  }

  if (shouldOpen) {
    setFlowerCardState(documentObject, selectedButton, true);
  }

  const status = documentObject.querySelector('#filter-status');
  if (status) {
    const name = selectedButton.dataset?.flowerName || selectedButton.flowerName || 'Flower';
    status.textContent = shouldOpen ? `${name} opened.` : `${name} closed.`;
  }
}

function initializeCatalog(documentObject, flowerList) {
  displayFlowerCards(documentObject, flowerList);

  const buttons = Array.from(documentObject.querySelectorAll('.flower-card__button'));
  for (const button of buttons) {
    button.addEventListener('click', () => toggleFlowerCard(documentObject, button));
  }

  documentObject.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;

    const openButton = buttons.find((button) => button.getAttribute('aria-expanded') === 'true');
    if (openButton) {
      toggleFlowerCard(documentObject, openButton);
      openButton.focus();
    }
  });
}

if (typeof document !== 'undefined' && typeof window !== 'undefined') {
  initializeCatalog(document, window.FLORIE_FLOWERS || []);
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    displayFlowerCards,
    flowerCardMarkup,
    initializeCatalog,
    toggleFlowerCard
  };
}
