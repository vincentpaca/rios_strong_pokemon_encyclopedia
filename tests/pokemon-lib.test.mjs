import assert from 'node:assert/strict';
import test from 'node:test';
import {
  filterPokemon,
  findPokemon,
  getPrimaryType,
  getRelatedForms,
  getTypeIconUrl,
} from '../src/lib/pokemon.js';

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

test('filters by query, category, and form category', () => {
  assert.deepEqual(
    filterPokemon(entries, { query: 'mega', category: 'All', form: 'All' }).map((entry) => entry.slug),
    ['mewtwo-mega-x'],
  );
  assert.deepEqual(
    filterPokemon(entries, { query: '', category: 'Mythical', form: 'All' }).map((entry) => entry.slug),
    ['mew'],
  );
  assert.deepEqual(
    filterPokemon(entries, { query: '', category: 'All', form: 'Mega' }).map((entry) => entry.slug),
    ['mewtwo-mega-x'],
  );
});

test('finds Pokemon by slug and returns related forms', () => {
  const mewtwo = findPokemon(entries, 'mewtwo');
  assert.equal(mewtwo?.name, 'Mewtwo');
  assert.deepEqual(getRelatedForms(entries, mewtwo).map((entry) => entry.slug), ['mewtwo-mega-x']);
});

test('builds static type icon URLs and primary type values', () => {
  assert.match(getTypeIconUrl('psychic'), /type-icons\/psychic\.svg$/);
  assert.equal(getPrimaryType(entries[1]), 'psychic');
});
