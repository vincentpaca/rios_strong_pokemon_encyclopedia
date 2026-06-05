import {
  getCategories,
  getFormFilters,
  getStrongPicks,
  getTypeIconUrl,
} from './lib/pokemon.js';

const typeLabels = {
  bug: 'Bug',
  dark: 'Dark',
  dragon: 'Dragon',
  electric: 'Electric',
  fairy: 'Fairy',
  fighting: 'Fighting',
  fire: 'Fire',
  flying: 'Flying',
  ghost: 'Ghost',
  grass: 'Grass',
  ground: 'Ground',
  ice: 'Ice',
  normal: 'Normal',
  poison: 'Poison',
  psychic: 'Psychic',
  rock: 'Rock',
  steel: 'Steel',
  water: 'Water',
};

function escapeHtml(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function escapeAttribute(value) {
  return escapeHtml(value);
}

function cssToken(value) {
  return String(value ?? 'normal')
    .toLowerCase()
    .replace(/[^a-z0-9-]/g, '');
}

function typeLabel(type) {
  return typeLabels[type] ?? type;
}

function formatHeight(height) {
  return `${(height / 10).toFixed(1)} m tall`;
}

function formatWeight(weight) {
  const kilograms = weight / 10;
  return `${kilograms >= 100 ? kilograms.toFixed(0) : kilograms.toFixed(1)} kg`;
}

function renderImage({ src, alt, className, eager = false }) {
  return `<img class="${className}" src="${escapeAttribute(src)}" alt="${escapeAttribute(alt)}" loading="${eager ? 'eager' : 'lazy'}" decoding="async" data-fallback-label="${escapeAttribute(alt)}" />`;
}

export function renderTypeOrb(type, { label = false } = {}) {
  const token = cssToken(type);
  const readable = typeLabel(type);
  const icon = `<span class="type-orb type-${token}" title="${escapeAttribute(readable)}"><img class="type-orb__icon" src="${getTypeIconUrl(token)}" alt="${escapeAttribute(readable)} type" loading="lazy" decoding="async" /></span>`;

  if (!label) {
    return icon;
  }

  return `<span class="type-badge">${icon}<span>${escapeHtml(readable)}</span></span>`;
}

function renderTypeOrbs(types) {
  return types.map((type) => renderTypeOrb(type)).join('');
}

function renderFilterChips({ label, kind, values, active }) {
  return `
    <div class="chip-group" aria-label="${escapeAttribute(label)}">
      ${values
        .map((value) => {
          const isActive = value === active;
          const dataAttribute = kind === 'category' ? 'data-filter-category' : 'data-filter-form';
          return `<button class="filter-chip${isActive ? ' is-active' : ''}" type="button" ${dataAttribute}="${escapeAttribute(value)}" aria-pressed="${isActive}">${escapeHtml(value)}</button>`;
        })
        .join('')}
    </div>
  `;
}

export function renderPokemonCard(entry, { compact = false } = {}) {
  const primaryType = cssToken(entry.types[0]);
  const ribbon = entry.formCategory
    ? `<span class="form-ribbon">${escapeHtml(entry.formCategory)}</span>`
    : '';

  return `
    <button class="pokemon-card type-card-${primaryType}${compact ? ' pokemon-card--compact' : ''} motion-card" type="button" data-slug="${escapeAttribute(entry.slug)}" aria-label="Open ${escapeAttribute(entry.name)}">
      <span class="card-energy" aria-hidden="true"></span>
      <span class="category-mark">${escapeHtml(entry.category)}</span>
      ${ribbon}
      <span class="sprite-stage">
        ${renderImage({ src: entry.sprite, alt: entry.name, className: 'card-sprite' })}
      </span>
      <span class="card-footer">
        <span class="card-name">${escapeHtml(entry.name)}</span>
        <span class="card-types" aria-label="${escapeAttribute(entry.types.map(typeLabel).join(' and '))}">${renderTypeOrbs(entry.types)}</span>
      </span>
    </button>
  `;
}

function renderStrongRail(entries) {
  const picks = getStrongPicks(entries);

  return `
    <section class="strong-rail motion-enter motion-delay-2" aria-label="Rio strong picks">
      <div class="section-heading">
        <span>Rio's power picks</span>
        <strong>${picks.length}</strong>
      </div>
      <div class="rail-track">
        ${picks.map((entry) => renderPokemonCard(entry, { compact: true })).join('')}
      </div>
    </section>
  `;
}

function renderHero(entries) {
  const [firstPick] = getStrongPicks(entries);
  const totalForms = entries.filter((entry) => entry.formCategory).length;

  return `
    <header class="hero motion-enter">
      <div class="hero-copy">
        <p class="hero-kicker">Rio's power dex</p>
        <h1 class="pokemon-title">Rio's Strong Pokemon Encyclopedia</h1>
        <div class="hero-stats" aria-label="Pokemon counts">
          <span><strong>${entries.length}</strong> cards</span>
          <span><strong>${totalForms}</strong> forms</span>
        </div>
      </div>
      <div class="hero-stage" aria-hidden="true">
        <span class="pokeball-ring"></span>
        <span class="spark spark-one"></span>
        <span class="spark spark-two"></span>
        <span class="spark spark-three"></span>
        ${firstPick ? renderImage({ src: firstPick.artwork, alt: firstPick.name, className: 'hero-pokemon', eager: true }) : ''}
      </div>
    </header>
  `;
}

function renderSearchAndFilters(entries, filters) {
  const categories = getCategories(entries);
  const forms = getFormFilters(entries);

  return `
    <section class="control-band motion-enter motion-delay-1" aria-label="Find Pokemon">
      <label class="search-box" for="pokemon-search">
        <i data-lucide="search" aria-hidden="true"></i>
        <input id="pokemon-search" type="search" value="${escapeAttribute(filters.query)}" placeholder="Search" autocomplete="off" aria-label="Search Pokemon" />
      </label>
      ${renderFilterChips({ label: 'Category filter', kind: 'category', values: categories, active: filters.category })}
      ${renderFilterChips({ label: 'Form filter', kind: 'form', values: forms, active: filters.form })}
    </section>
  `;
}

function renderGrid(entries) {
  if (entries.length === 0) {
    return `
      <section class="empty-state" aria-live="polite">
        <i data-lucide="sparkles" aria-hidden="true"></i>
        <h2>No Pokemon found</h2>
        <button class="primary-action" type="button" data-action="clear-search">Show all</button>
      </section>
    `;
  }

  return `
    <section class="grid-section motion-enter motion-delay-3" id="all-pokemon">
      <div class="section-heading">
        <span>All strong Pokemon</span>
        <strong>${entries.length}</strong>
      </div>
      <div class="pokemon-grid">
        ${entries.map((entry) => renderPokemonCard(entry)).join('')}
      </div>
    </section>
  `;
}

function renderBottomNav(view) {
  const isDetail = view === 'detail';

  return `
    <nav class="bottom-nav" aria-label="Quick actions">
      <button type="button" data-action="back" class="${isDetail ? '' : 'is-muted'}" aria-label="Back" aria-disabled="${isDetail ? 'false' : 'true'}">
        <i data-lucide="chevron-left" aria-hidden="true"></i>
        <span>Back</span>
      </button>
      <button type="button" data-action="home" class="${view === 'home' ? 'is-active' : ''}" aria-label="Home">
        <i data-lucide="home" aria-hidden="true"></i>
        <span>Home</span>
      </button>
      <button type="button" data-action="random" aria-label="Random Pokemon">
        <i data-lucide="shuffle" aria-hidden="true"></i>
        <span>Random</span>
      </button>
      <button type="button" data-action="top" aria-label="Back to top">
        <i data-lucide="chevrons-up" aria-hidden="true"></i>
        <span>Top</span>
      </button>
    </nav>
  `;
}

function renderRelatedForms(related) {
  if (related.length === 0) {
    return '';
  }

  return `
    <section class="related-forms motion-enter motion-delay-5" aria-label="Related forms">
      <div class="section-heading">
        <span>Other forms</span>
        <strong>${related.length}</strong>
      </div>
      <div class="related-grid">
        ${related.map((entry) => renderPokemonCard(entry, { compact: true })).join('')}
      </div>
    </section>
  `;
}

export function renderDetailView(entry, related = []) {
  if (!entry) {
    return '';
  }

  const types = entry.types.map((type) => renderTypeOrb(type, { label: true })).join('');

  return `
    <section class="detail-view type-detail-${cssToken(entry.types[0])} motion-page" role="region" aria-label="Pokemon detail">
      <div class="detail-topbar">
        <span class="detail-eyebrow">Pokemon profile</span>
        <span class="detail-number">#${String(entry.id).padStart(3, '0')}</span>
      </div>
      <div class="detail-hero">
        <div class="detail-title motion-enter motion-delay-1">
          <p>${escapeHtml(entry.category)} ${escapeHtml(entry.generation)}</p>
          <h2>${escapeHtml(entry.name)}</h2>
          <div class="detail-types">${types}</div>
        </div>
        <div class="detail-art-grid motion-enter motion-delay-2">
          <figure class="art-panel normal-panel pokemon-idle-panel">
            <figcaption>Normal</figcaption>
            ${renderImage({ src: entry.artwork, alt: `${entry.name} normal`, className: 'detail-art detail-art-normal pokemon-idle-art', eager: true })}
          </figure>
          <figure class="art-panel shiny-panel pokemon-idle-panel shiny-effect-panel">
            <figcaption>Shiny</figcaption>
            <span class="shiny-sweep" aria-hidden="true"></span>
            <span class="shiny-sparkles" aria-hidden="true">
              <span></span>
              <span></span>
              <span></span>
            </span>
            ${renderImage({ src: entry.shinyArtwork, alt: `${entry.name} shiny`, className: 'detail-art detail-art-shiny pokemon-idle-art' })}
          </figure>
        </div>
      </div>
      <div class="fact-strip motion-enter motion-delay-3">
        <span><strong>Type</strong>${escapeHtml(entry.types.map(typeLabel).join(' / '))}</span>
        <span><strong>Size</strong>${escapeHtml(formatHeight(entry.height))}</span>
        <span><strong>Weight</strong>${escapeHtml(formatWeight(entry.weight))}</span>
      </div>
      <div class="story-panels motion-enter motion-delay-4">
        <article class="story-panel">
          <i data-lucide="book-open" aria-hidden="true"></i>
          <p>${escapeHtml(entry.kidFact)}</p>
        </article>
        <article class="story-panel">
          <i data-lucide="zap" aria-hidden="true"></i>
          <p>${escapeHtml(entry.strongFact)}</p>
        </article>
      </div>
      ${renderRelatedForms(related)}
    </section>
  `;
}

function renderHome({ entries, filteredEntries, filters }) {
  return `
    ${renderHero(entries)}
    ${renderSearchAndFilters(entries, filters)}
    ${renderStrongRail(entries)}
    ${renderGrid(filteredEntries)}
  `;
}

export function renderApp({ entries, filteredEntries, selected, related, filters, view = 'home' }) {
  const isDetail = view === 'detail' && selected;
  const content = isDetail
    ? renderDetailView(selected, related)
    : renderHome({ entries, filteredEntries, filters });

  return `
    <div class="site-shell ${isDetail ? 'is-detail' : 'is-home'} motion-page">
      <main>
        ${content}
      </main>
      ${renderBottomNav(isDetail ? 'detail' : 'home')}
    </div>
  `;
}
