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
          <img src="${flower.image}" alt="" width="512" height="512" loading="lazy" decoding="async">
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

  const status = documentObject.querySelector('#card-status');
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

function setBouquetState(documentObject, button, isOpen) {
  const detailsId = button.getAttribute('aria-controls');
  const details = detailsId ? documentObject.querySelector(`#${detailsId}`) : null;
  const card = button.closest?.('.bouquet-card');
  const hint = button.querySelector?.('[data-bouquet-hint]');
  const status = documentObject.querySelector('[data-bouquet-status]');

  button.setAttribute('aria-expanded', String(isOpen));
  if (details) details.hidden = !isOpen;
  if (card) card.classList.toggle('bouquet-card--open', isOpen);
  if (hint) hint.textContent = isOpen ? 'Close my bouquet' : 'Open my bouquet';
  if (status) status.textContent = isOpen ? 'Bouquet note opened.' : 'Bouquet note closed.';
}

function initializeBouquetReveal(documentObject) {
  const button = documentObject.querySelector('[data-bouquet-button]');
  if (!button) return;

  button.addEventListener('click', () => {
    const shouldOpen = button.getAttribute('aria-expanded') !== 'true';
    setBouquetState(documentObject, button, shouldOpen);
  });

  documentObject.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || button.getAttribute('aria-expanded') !== 'true') return;

    setBouquetState(documentObject, button, false);
    button.focus();
  });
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

const REQUIRED_RECOMMENDATION_FIELDS = ['purpose', 'occasion', 'relationship', 'closeness'];

function getMissingRequiredAnswers(answers) {
  return REQUIRED_RECOMMENDATION_FIELDS.filter((field) => !answers[field]);
}

function readableChoice(value) {
  const labels = {
    anniversary: 'anniversary',
    birthday: 'birthday',
    graduation: 'graduation',
    recovery: 'recovery',
    sympathy: 'sympathy',
    'just-because': 'just-because moment',
    partner: 'partner',
    family: 'family member',
    friend: 'friend',
    coworker: 'coworker',
    acquaintance: 'acquaintance',
    'very-close': 'very close relationship',
    close: 'close relationship',
    'somewhat-close': 'somewhat close relationship',
    'not-close': 'less close relationship',
    fragrant: 'fragrant scent',
    light: 'light scent',
    'little-none': 'little or no scent'
  };

  return labels[value] || value.replaceAll('-', ' ');
}

function withIndefiniteArticle(value) {
  const readable = readableChoice(value);
  return `${/^[aeiou]/i.test(readable) ? 'an' : 'a'} ${readable}`;
}

function getRecommendations(answers, flowerList) {
  const matchRules = [
    {
      answer: 'purpose',
      tags: 'purposeTags',
      explain: (value) => `expresses ${readableChoice(value)}`
    },
    {
      answer: 'occasion',
      tags: 'occasionTags',
      explain: (value) => `fits ${withIndefiniteArticle(value)}`
    },
    {
      answer: 'relationship',
      tags: 'relationshipTags',
      explain: (value) => `works for a ${readableChoice(value)}`
    },
    {
      answer: 'closeness',
      tags: 'closenessTags',
      explain: (value) => `suits a ${readableChoice(value)}`
    },
    {
      answer: 'color',
      tags: 'colorTags',
      explain: (value) => `matches a ${readableChoice(value)} color preference`
    },
    {
      answer: 'scent',
      tags: 'scentTags',
      explain: (value) => `matches a ${readableChoice(value)} preference`
    }
  ];

  return flowerList
    .map((flower, originalIndex) => {
      const matches = matchRules
        .filter((rule) => answers[rule.answer] && flower[rule.tags].includes(answers[rule.answer]))
        .map((rule) => rule.explain(answers[rule.answer]));

      return { flower, matches, score: matches.length, originalIndex };
    })
    .filter((result) => result.score > 0)
    .sort((first, second) => second.score - first.score || first.originalIndex - second.originalIndex)
    .slice(0, 3)
    .map(({ originalIndex, ...result }) => result);
}

function recommendationMarkup(recommendation) {
  const { flower, matches } = recommendation;
  return `
    <article class="recommendation-card">
      <img src="${flower.image}" alt="" width="256" height="256" loading="lazy" decoding="async">
      <div>
        <h3>${flower.name}</h3>
        <p class="recommendation-card__meaning">${flower.meaning}</p>
        <p><strong>Why it fits:</strong> ${matches.join('; ')}.</p>
      </div>
    </article>
  `;
}

function initializeRecommendationForm(documentObject, flowerList) {
  const form = documentObject.querySelector('#recommendation-form');
  const results = documentObject.querySelector('#recommendation-results');
  if (!form || !results) return;

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const answers = Object.fromEntries(new FormData(form).entries());
    const missing = getMissingRequiredAnswers(answers);
    if (missing.length > 0) {
      const firstMissing = form.elements.namedItem(missing[0]);
      firstMissing?.focus();
      firstMissing?.reportValidity?.();
      return;
    }

    const recommendations = getRecommendations(answers, flowerList);
    const list = results.querySelector('[data-results-list]');
    list.innerHTML = recommendations.map(recommendationMarkup).join('');
    results.hidden = false;
    results.querySelector('h2')?.focus();
  });
}

if (typeof document !== 'undefined' && typeof window !== 'undefined') {
  initializeCatalog(document, window.FLORIE_FLOWERS || []);
  initializeFilters(document, window.FLORIE_FLOWERS || []);
  initializeRecommendationForm(document, window.FLORIE_FLOWERS || []);
  initializeBouquetReveal(document);
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    displayFlowerCards,
    filterFlowers,
    filterSummary,
    flowerCardMarkup,
    getMissingRequiredAnswers,
    getRecommendations,
    initializeCatalog,
    initializeBouquetReveal,
    initializeFilters,
    initializeRecommendationForm,
    toggleFlowerCard
  };
}
