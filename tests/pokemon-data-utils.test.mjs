import assert from 'node:assert/strict';
import test from 'node:test';
import {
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
