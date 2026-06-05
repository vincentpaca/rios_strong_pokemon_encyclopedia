import assert from 'node:assert/strict';
import test from 'node:test';
import {
  buildKidFact,
  buildStrongFact,
  cleanFlavorText,
  formatPokemonName,
  getFormCategory,
  shouldIncludeVariety,
} from '../scripts/pokemon-data-utils.mjs';

test('formats Pokemon and form names for display', () => {
  assert.equal(formatPokemonName('mega-mewtwo-x'), 'Mega Mewtwo X');
  assert.equal(formatPokemonName('zacian-crowned'), 'Crowned Zacian');
  assert.equal(formatPokemonName('giratina-origin'), 'Origin Giratina');
  assert.equal(formatPokemonName('calyrex-ice-rider'), 'Ice Rider Calyrex');
  assert.equal(formatPokemonName('tapu-koko'), 'Tapu Koko');
  assert.equal(formatPokemonName('ho-oh'), 'Ho-Oh');
});

test('classifies major forms that should appear as cards', () => {
  assert.equal(getFormCategory('mewtwo-mega-x'), 'Mega');
  assert.equal(getFormCategory('kyogre-primal'), 'Primal');
  assert.equal(getFormCategory('zacian-crowned'), 'Crowned');
  assert.equal(getFormCategory('giratina-origin'), 'Origin');
  assert.equal(getFormCategory('calyrex-ice-rider'), 'Rider');
  assert.equal(getFormCategory('shaymin-sky'), 'Sky');
  assert.equal(getFormCategory('mewtwo'), null);
});

test('includes default varieties and major non-default forms only', () => {
  assert.equal(shouldIncludeVariety({ name: 'mewtwo', isDefault: true }), true);
  assert.equal(shouldIncludeVariety({ name: 'mewtwo-mega-x', isDefault: false }), true);
  assert.equal(shouldIncludeVariety({ name: 'arceus-fighting', isDefault: false }), false);
});

test('cleans flavor text into one readable sentence', () => {
  assert.equal(cleanFlavorText('A strong\nPokemon.\fIt runs fast.'), 'A strong Pokemon.');
});

test('writes form facts without generic repeated copy', () => {
  const entry = {
    name: 'Mega Mewtwo X',
    slug: 'mewtwo-mega-x',
    category: 'Legendary',
    types: ['psychic', 'fighting'],
    formCategory: 'Mega',
    flavorText: 'Mewtwo was created by a scientist after years of gene splicing and DNA engineering experiments.',
  };

  assert.equal(buildKidFact(entry), 'Mega Mewtwo X is a Mega Evolution built for close-up battles.');
  assert.equal(buildStrongFact(entry), 'It mixes Psychic focus with Fighting strength, so it can strike with mind power and muscle.');
});

test('writes named type facts for regular Pokemon', () => {
  const entry = {
    name: 'Cosmoem',
    slug: 'cosmoem',
    category: 'Legendary',
    types: ['psychic'],
    formCategory: null,
    flavorText: 'It sucks in dust from the air at an astounding rate.',
  };

  assert.equal(buildKidFact(entry), 'Cosmoem stores energy inside its tiny body while it gets ready to evolve.');
  assert.equal(buildStrongFact(entry), 'Cosmoem uses Psychic power to focus, guard itself, and surprise opponents.');
});
