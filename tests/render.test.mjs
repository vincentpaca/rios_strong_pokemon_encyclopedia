import assert from 'node:assert/strict';
import test from 'node:test';
import { renderApp, renderDetailView, renderPokemonCard } from '../src/render.js';

const entries = [
  {
    id: 150,
    speciesId: 150,
    slug: 'mewtwo',
    name: 'Mewtwo',
    category: 'Legendary',
    generation: 'Generation I',
    types: ['psychic'],
    formCategory: null,
    isDefault: true,
    sprite: 'mewtwo.png',
    artwork: 'mewtwo-art.png',
    shinyArtwork: 'mewtwo-shiny.png',
    height: 20,
    weight: 1220,
    kidFact: 'Mewtwo is a very strong Psychic Pokemon.',
    strongFact: 'It can move things with its mind.',
    relatedSlugs: ['mewtwo-mega-x'],
  },
  {
    id: 10043,
    speciesId: 150,
    slug: 'mewtwo-mega-x',
    name: 'Mega Mewtwo X',
    category: 'Legendary',
    generation: 'Generation VI',
    types: ['psychic', 'fighting'],
    formCategory: 'Mega',
    isDefault: false,
    sprite: 'mega-x.png',
    artwork: 'mega-x-art.png',
    shinyArtwork: 'mega-x-shiny.png',
    height: 23,
    weight: 1270,
    kidFact: 'Mega Mewtwo X is a battle form.',
    strongFact: 'It adds Fighting power.',
    relatedSlugs: ['mewtwo'],
  },
  {
    id: 151,
    speciesId: 151,
    slug: 'mew',
    name: 'Mew',
    category: 'Mythical',
    generation: 'Generation I',
    types: ['psychic'],
    formCategory: null,
    isDefault: true,
    sprite: 'mew.png',
    artwork: 'mew-art.png',
    shinyArtwork: 'mew-shiny.png',
    height: 4,
    weight: 40,
    kidFact: 'Mew is playful and rare.',
    strongFact: 'It can learn many moves.',
    relatedSlugs: [],
  },
];

test('renders the home shell with title, filters, and tappable Pokemon cards', () => {
  const html = renderApp({
    entries,
    filteredEntries: entries,
    selected: entries[0],
    related: [entries[1]],
    filters: { query: '', category: 'All', form: 'All' },
  });

  assert.match(html, /Rio's Strong Pokemon Encyclopedia/);
  assert.match(html, /class="pokemon-title"/);
  assert.match(html, /aria-label="Search Pokemon"/);
  assert.match(html, /aria-label="Open Mewtwo"/);
  assert.match(html, /aria-label="Open Mew"/);
});

test('renders graphical Pokemon cards with type icon orbs and form ribbons', () => {
  const html = renderPokemonCard(entries[1]);

  assert.match(html, /motion-card/);
  assert.match(html, /form-ribbon/);
  assert.match(html, /Mega Mewtwo X/);
  assert.match(html, /class="type-orb type-psychic"/);
  assert.match(html, /class="type-orb type-fighting"/);
  assert.match(html, /src="\.\/type-icons\/psychic\.svg"/);
  assert.match(html, /src="\.\/type-icons\/fighting\.svg"/);
});

test('renders a detail page with normal, shiny, facts, and related forms', () => {
  const html = renderDetailView(entries[0], [entries[1]]);

  assert.match(html, /class="detail-view[^"]*motion-page"/);
  assert.match(html, /role="region" aria-label="Pokemon detail"/);
  assert.match(html, /class="detail-title motion-enter motion-delay-1"/);
  assert.match(html, /class="detail-art-grid motion-enter motion-delay-2"/);
  assert.match(html, /class="fact-strip motion-enter motion-delay-3"/);
  assert.match(html, /class="story-panels motion-enter motion-delay-4"/);
  assert.match(html, /Normal/);
  assert.match(html, /Shiny/);
  assert.match(html, /Mewtwo is a very strong Psychic Pokemon./);
  assert.match(html, /Mega Mewtwo X/);
});

test('renders animated detail art with shiny shimmer hooks', () => {
  const html = renderDetailView(entries[0], [entries[1]]);

  assert.match(html, /class="art-panel normal-panel pokemon-idle-panel"/);
  assert.match(html, /class="art-panel shiny-panel pokemon-idle-panel shiny-effect-panel"/);
  assert.match(html, /class="detail-art detail-art-normal pokemon-idle-art"/);
  assert.match(html, /class="detail-art detail-art-shiny pokemon-idle-art"/);
  assert.match(html, /class="shiny-sweep" aria-hidden="true"/);
  assert.match(html, /class="shiny-sparkles" aria-hidden="true"/);
});

test('renders a stable four-action mobile command bar', () => {
  const html = renderApp({
    entries,
    filteredEntries: entries,
    selected: entries[0],
    related: [entries[1]],
    filters: { query: '', category: 'All', form: 'All' },
    view: 'detail',
  });

  assert.match(html, /class="bottom-nav"/);
  assert.match(html, /class="site-shell is-detail motion-page"/);
  assert.match(html, /data-action="back"/);
  assert.match(html, /aria-label="Back"/);
  assert.match(html, /aria-label="Home"/);
  assert.match(html, /aria-label="Random Pokemon"/);
  assert.match(html, /aria-label="Back to top"/);
});
