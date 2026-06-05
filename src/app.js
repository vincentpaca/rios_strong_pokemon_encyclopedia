import { pokemonEntries } from './data/pokemon-data.js';
import { filterPokemon, findPokemon, getRelatedForms } from './lib/pokemon.js';
import { renderApp } from './render.js';

const root = document.querySelector('#root');

const state = {
  filters: {
    query: '',
    category: 'All',
    form: 'All',
  },
};

function currentSlug() {
  const hash = window.location.hash.replace(/^#\/?/, '');
  return hash.startsWith('pokemon/') ? decodeURIComponent(hash.replace('pokemon/', '')) : '';
}

function setHomeRoute() {
  history.pushState('', document.title, `${window.location.pathname}${window.location.search}`);
  render({ scrollTop: true });
}

function openPokemon(slug) {
  const nextHash = `#pokemon/${encodeURIComponent(slug)}`;
  if (window.location.hash === nextHash) {
    render({ scrollTop: true });
    return;
  }

  window.location.hash = nextHash;
}

function randomPokemon() {
  const filtered = filterPokemon(pokemonEntries, state.filters);
  const pool = filtered.length > 0 ? filtered : pokemonEntries;
  const pick = pool[Math.floor(Math.random() * pool.length)];
  if (pick) {
    openPokemon(pick.slug);
  }
}

function restoreSearchFocus(snapshot) {
  if (!snapshot?.wasSearchActive) {
    return;
  }

  const input = document.querySelector('#pokemon-search');
  if (!input) {
    return;
  }

  input.focus();
  input.setSelectionRange(snapshot.cursor, snapshot.cursor);
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'auto' });
}

function handleImageErrors() {
  root.querySelectorAll('img[data-fallback-label]').forEach((image) => {
    image.addEventListener(
      'error',
      () => {
        const fallback = document.createElement('span');
        fallback.className = 'image-fallback';
        fallback.textContent = image.dataset.fallbackLabel?.charAt(0) || '?';
        image.replaceWith(fallback);
      },
      { once: true },
    );
  });
}

function wireDynamicEvents() {
  const search = root.querySelector('#pokemon-search');
  if (search) {
    search.addEventListener('input', (event) => {
      state.filters.query = event.currentTarget.value;
      render();
    });
  }
}

function handleRootClick(event) {
  const card = event.target.closest('[data-slug]');
  if (card) {
    openPokemon(card.dataset.slug);
    return;
  }

  const category = event.target.closest('[data-filter-category]');
  if (category) {
    state.filters.category = category.dataset.filterCategory;
    render();
    return;
  }

  const form = event.target.closest('[data-filter-form]');
  if (form) {
    state.filters.form = form.dataset.filterForm;
    render();
    return;
  }

  const action = event.target.closest('[data-action]')?.dataset.action;
  if (action === 'back') {
    if (currentSlug()) {
      setHomeRoute();
    }
    return;
  }

  if (action === 'home') {
    setHomeRoute();
    return;
  }

  if (action === 'top') {
    scrollToTop();
    return;
  }

  if (action === 'random') {
    randomPokemon();
    return;
  }

  if (action === 'clear-search') {
    state.filters.query = '';
    state.filters.category = 'All';
    state.filters.form = 'All';
    render();
  }
}

function render({ scrollTop = false } = {}) {
  const active = document.activeElement;
  const focusSnapshot =
    active?.id === 'pokemon-search'
      ? { wasSearchActive: true, cursor: active.selectionStart ?? state.filters.query.length }
      : null;

  const slug = currentSlug();
  const selected = slug ? findPokemon(pokemonEntries, slug) : null;
  const filteredEntries = filterPokemon(pokemonEntries, state.filters);
  const html = renderApp({
    entries: pokemonEntries,
    filteredEntries,
    selected,
    related: selected ? getRelatedForms(pokemonEntries, selected) : [],
    filters: state.filters,
    view: selected ? 'detail' : 'home',
  });

  const update = () => {
    root.innerHTML = html;
    wireDynamicEvents();
    handleImageErrors();
    window.lucide?.createIcons?.();
    restoreSearchFocus(focusSnapshot);
    if (scrollTop) {
      requestAnimationFrame(scrollToTop);
    }
  };

  update();
}

root.addEventListener('click', handleRootClick);
window.addEventListener('hashchange', () => render({ scrollTop: true }));
window.addEventListener('popstate', () => render({ scrollTop: true }));

render();
