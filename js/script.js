'use strict';

function flowerCardMarkup(flower) {
  const occasions = flower.occasions.join(' · ');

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
        <p class="flower-card__inside-title">A note from ${flower.name}</p>
        <p class="flower-card__meaning">${flower.meaning}</p>
        <p>${flower.symbolism}</p>
        <dl>
          <div>
            <dt>Scent</dt>
            <dd>${flower.scent}</dd>
          </div>
          <div>
            <dt>Chosen for</dt>
            <dd>${occasions}</dd>
          </div>
        </dl>
      </div>
    </article>
  `;
}

function filterFlowers(flowerList, meaning = 'all', occasion = 'all') {
  return flowerList.filter((flower) => {
    const meaningMatches = meaning === 'all' || flower.meaningTags.includes(meaning);
    const occasionMatches = occasion === 'all' || flower.occasionTags.includes(occasion);
    return meaningMatches && occasionMatches;
  });
}

function filterSummary(visibleFlowers, total) {
  if (visibleFlowers.length === 0) {
    return 'No flowers match those filters. Try another combination.';
  }

  if (visibleFlowers.length === total) {
    return `Showing all ${total} flowers.`;
  }

  return `Showing ${visibleFlowers.length} of ${total} flowers.`;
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
  connectFlowerButtons(documentObject);

  documentObject.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;

    const buttons = Array.from(documentObject.querySelectorAll('.flower-card__button'));
    const openButton = buttons.find((button) => button.getAttribute('aria-expanded') === 'true');
    if (openButton) {
      toggleFlowerCard(documentObject, openButton);
      openButton.focus();
    }
  });
}

function connectFlowerButtons(documentObject) {
  const buttons = Array.from(documentObject.querySelectorAll('.flower-card__button'));
  for (const button of buttons) {
    button.addEventListener('click', () => toggleFlowerCard(documentObject, button));
  }
}

function initializeFilters(documentObject, flowerList) {
  const meaningSelect = documentObject.querySelector('#meaning-filter');
  const occasionSelect = documentObject.querySelector('#occasion-filter');
  if (!meaningSelect || !occasionSelect) return;

  const applyFilters = () => {
    const visibleFlowers = filterFlowers(flowerList, meaningSelect.value, occasionSelect.value);
    displayFlowerCards(documentObject, visibleFlowers);
    connectFlowerButtons(documentObject);

    const status = documentObject.querySelector('#filter-status');
    if (status) {
      status.textContent = filterSummary(visibleFlowers, flowerList.length);
    }

    meaningSelect.closest('.filter-field')?.classList.toggle('filter-field--active', meaningSelect.value !== 'all');
    occasionSelect.closest('.filter-field')?.classList.toggle('filter-field--active', occasionSelect.value !== 'all');
  };

  meaningSelect.addEventListener('change', applyFilters);
  occasionSelect.addEventListener('change', applyFilters);
}

if (typeof document !== 'undefined' && typeof window !== 'undefined') {
  initializeCatalog(document, window.FLORIE_FLOWERS || []);
  initializeFilters(document, window.FLORIE_FLOWERS || []);
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    displayFlowerCards,
    filterFlowers,
    filterSummary,
    flowerCardMarkup,
    initializeCatalog,
    initializeFilters,
    toggleFlowerCard
  };
}
