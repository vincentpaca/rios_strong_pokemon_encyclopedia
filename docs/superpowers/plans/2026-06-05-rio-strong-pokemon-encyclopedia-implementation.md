# Rio Strong Pokemon Encyclopedia Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build Rio's mobile-first static Pokemon encyclopedia with generated Legendary, Mythical, and major-form data.

**Architecture:** Use browser-native JavaScript modules that build to static `dist/` output with a small Node copy/build script. Generate Pokemon data before build into `src/data/pokemon-data.js`, bundle type icons in `public/type-icons/`, and keep browser behavior local with no runtime API dependency.

**Tech Stack:** HTML, CSS, browser-native JavaScript modules, Node built-in test runner, PokeAPI data generation, static public assets.

---

## File Structure

- Create `package.json`, `index.html`, `scripts/build.mjs`, `scripts/serve.mjs`: app, build, serve, and test tooling.
- Create `scripts/pokemon-data-utils.mjs`: pure generation helpers for names, form classification, flavor cleanup, and entry shaping.
- Create `scripts/sync-type-icons.mjs`: downloads Pokemon type SVG icons into `public/type-icons/`.
- Create `scripts/generate-pokemon-data.mjs`: fetches PokeAPI data and writes static `src/data/pokemon-data.js`.
- Create `tests/pokemon-data-utils.test.mjs`: unit coverage for generation helpers.
- Create `src/lib/pokemon.js`: filtering, lookup, type icon URL, related-form helpers.
- Create `tests/pokemon-lib.test.mjs`: unit coverage for local app helpers.
- Create `src/render.js`: reusable render functions for Hero, FilterBar, PokemonCard, DetailView, BottomNav, TypeOrb, and image fallback markup.
- Create `src/app.js`: app state, browser event handling, card tap, search, filters, hash routing, and lucide icon refresh.
- Create `tests/render.test.mjs`: behavior coverage for title render, card render, and detail render.
- Create `src/styles.css`: mobile-first visual system, card art, type orbs, bottom nav, desktop expansion, and reduced-motion handling.
- Generate `src/data/pokemon-data.js` and `public/type-icons/*.svg`: committed static data/assets.

---

### Task 1: Static App Tooling

**Files:**
- Create: `package.json`
- Create: `index.html`
- Create: `scripts/build.mjs`
- Create: `scripts/serve.mjs`

- [ ] **Step 1: Add package and config files**

Create a zero-dependency static app configured for Node script build output and Node built-in tests. `package.json` scripts:

```json
{
  "scripts": {
    "sync:type-icons": "node scripts/sync-type-icons.mjs",
    "generate:data": "node scripts/generate-pokemon-data.mjs",
    "prepare:static": "node scripts/sync-type-icons.mjs && node scripts/generate-pokemon-data.mjs",
    "build": "node scripts/build.mjs",
    "test": "node --test tests/*.test.mjs",
    "serve": "node scripts/serve.mjs dist 4173"
  }
}
```

- [ ] **Step 2: Run baseline tests**

Run: `node --test tests/*.test.mjs`

Expected: Node reports no matching test files before feature tests exist. If the shell glob fails because the directory is empty, use the first real test in Task 2 as the baseline.

---

### Task 2: Data Generation Helpers, Test First

**Files:**
- Create: `tests/pokemon-data-utils.test.mjs`
- Create: `scripts/pokemon-data-utils.mjs`

- [ ] **Step 1: Write failing helper tests**

Add this helper test file:

```js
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
  assert.equal(cleanFlavorText('A strong\\nPokemon.\\fIt runs fast.'), 'A strong Pokemon.');
});
```

- [ ] **Step 2: Verify helper tests fail**

Run: `node --test tests/pokemon-data-utils.test.mjs`

Expected: FAIL because `scripts/pokemon-data-utils.mjs` does not exist or named exports are missing.

- [ ] **Step 3: Implement helpers**

Implement exact exports used by the test. `shouldIncludeVariety` must include default forms and approved major form names, while excluding type-only Arceus/Silvally/Genesect drive style variants from home cards.

- [ ] **Step 4: Verify helper tests pass**

Run: `node --test tests/pokemon-data-utils.test.mjs`

Expected: PASS.

---

### Task 3: Static Data And Asset Generation

**Files:**
- Create: `scripts/sync-type-icons.mjs`
- Create: `scripts/generate-pokemon-data.mjs`
- Generate: `public/type-icons/*.svg`
- Generate: `src/data/pokemon-data.js`

- [ ] **Step 1: Add type icon sync script**

Create `scripts/sync-type-icons.mjs` to download the 18 type icons from `https://raw.githubusercontent.com/duiker101/pokemon-type-svg-icons/master/icons/<type>.svg` into `public/type-icons/<type>.svg`.

- [ ] **Step 2: Add Pokemon data generation script**

Create `scripts/generate-pokemon-data.mjs` that:

- Fetches all species from PokeAPI.
- Keeps species where `is_legendary` or `is_mythical`.
- Includes default varieties and major forms from `shouldIncludeVariety`.
- Fetches Pokemon details for selected varieties.
- Writes a sorted `src/data/pokemon-data.js` export.
- Stores all runtime encyclopedia facts locally in that generated file.

- [ ] **Step 3: Run static preparation**

Run: `node scripts/sync-type-icons.mjs && node scripts/generate-pokemon-data.mjs`

Expected: type icons are written under `public/type-icons/`, generated Pokemon data is written under `src/data/pokemon-data.js`, and the command exits `0`.

- [ ] **Step 4: Inspect generated data sanity**

Run:

```bash
node -e "import('./src/data/pokemon-data.js').then((m) => console.log(m.pokemonEntries.length))"
rg -n "Mega Mewtwo X|Primal Kyogre|Rayquaza|Mew|Zacian" src/data/pokemon-data.js
find public/type-icons -name '*.svg' | wc -l
```

Expected: generated data contains representative Legendary/Mythical major forms, and 18 type icons exist.

---

### Task 4: Local Pokemon App Helpers, Test First

**Files:**
- Create: `tests/pokemon-lib.test.mjs`
- Create: `src/lib/pokemon.js`

- [ ] **Step 1: Write failing app helper tests**

Add this test file with small inline fixtures so tests do not depend on generated data:

```js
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
  assert.deepEqual(filterPokemon(entries, { query: 'mega', category: 'All', form: 'All' }).map((entry) => entry.slug), ['mewtwo-mega-x']);
  assert.deepEqual(filterPokemon(entries, { query: '', category: 'Mythical', form: 'All' }).map((entry) => entry.slug), ['mew']);
  assert.deepEqual(filterPokemon(entries, { query: '', category: 'All', form: 'Mega' }).map((entry) => entry.slug), ['mewtwo-mega-x']);
});

test('finds Pokemon by slug and returns related forms', () => {
  const mewtwo = findPokemon(entries, 'mewtwo');
  assert.equal(mewtwo?.name, 'Mewtwo');
  assert.deepEqual(getRelatedForms(entries, mewtwo).map((entry) => entry.slug), ['mewtwo-mega-x']);
});

test('builds static type icon URLs and primary type values', () => {
  assert.match(getTypeIconUrl('psychic'), /type-icons\\/psychic\\.svg$/);
  assert.equal(getPrimaryType(entries[1]), 'psychic');
});
```

- [ ] **Step 2: Verify app helper tests fail**

Run: `node --test tests/pokemon-lib.test.mjs`

Expected: FAIL because `src/lib/pokemon.js` does not exist or exports are missing.

- [ ] **Step 3: Implement app helpers**

Implement:

- `filterPokemon(entries, state)`
- `findPokemon(entries, slug)`
- `getRelatedForms(entries, entry)`
- `getTypeIconUrl(type)`
- `getPrimaryType(entry)`

- [ ] **Step 4: Verify app helper tests pass**

Run: `node --test tests/pokemon-lib.test.mjs`

Expected: PASS.

---

### Task 5: Static UI Rendering And Browser Behavior, Test First

**Files:**
- Create: `tests/render.test.mjs`
- Create: `src/render.js`
- Create: `src/app.js`

- [ ] **Step 1: Write failing UI tests**

Add this render behavior test:

```js
import assert from 'node:assert/strict';
import test from 'node:test';
import {
  renderApp,
  renderDetailView,
  renderPokemonCard,
} from '../src/render.js';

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

test('renders title and Pokemon cards', () => {
  const html = renderApp({ entries, filteredEntries: entries, selected: entries[0], related: [entries[1]], filters: { query: '', category: 'All', form: 'All' } });
  assert.match(html, /Rio's Strong Pokemon Encyclopedia/);
  assert.match(html, /aria-label="Open Mewtwo"/);
  assert.match(html, /aria-label="Open Mew"/);
});

test('renders graphical card with type icon orb and form ribbon', () => {
  const html = renderPokemonCard(entries[1]);
  assert.match(html, /form-ribbon/);
  assert.match(html, /Mega Mewtwo X/);
  assert.match(html, /type-icons\\/psychic.svg/);
  assert.match(html, /type-icons\\/fighting.svg/);
});

test('renders detail with normal, shiny, and related form controls', () => {
  const html = renderDetailView(entries[0], [entries[1]]);
  assert.match(html, /role="region" aria-label="Pokemon detail"/);
  assert.match(html, /Normal/);
  assert.match(html, /Shiny/);
  assert.match(html, /Mega Mewtwo X/);
});
```

- [ ] **Step 2: Verify UI tests fail**

Run: `node --test tests/render.test.mjs`

Expected: FAIL because render exports do not exist yet.

- [ ] **Step 3: Implement UI rendering and browser state**

Build mobile-first render functions and `src/app.js` browser event handling using generated data and local helper functions. Use lucide icons through the bundled static lucide browser script. Keep home cards visual and move readable facts into detail.

- [ ] **Step 4: Verify UI tests pass**

Run: `node --test tests/render.test.mjs`

Expected: PASS.

---

### Task 6: Mobile-First Styles And Static Build

**Files:**
- Create: `src/styles.css`
- Modify: render class names to match `app-shell`, `hero`, `filter-bar`, `pokemon-card`, `detail-view`, `type-orb`, and `bottom-nav`.

- [ ] **Step 1: Implement styles**

Add CSS for:

- Pokemon-style title.
- Red, black, and pink palette.
- Mobile hero and battle-frame artwork.
- Sticky search/filter controls.
- Horizontal Strong Picks rail.
- Two-column mobile card grid.
- Type icon orbs and form ribbons.
- Detail reveal and normal/shiny art panels.
- Fixed bottom nav.
- Desktop responsive expansion.
- `prefers-reduced-motion: reduce`.

- [ ] **Step 2: Run full tests**

Run: `node --test tests/*.test.mjs`

Expected: PASS for all test files.

- [ ] **Step 3: Build static output**

Run: `node scripts/build.mjs`

Expected: build exits `0` and writes `dist/`.

---

### Task 7: Browser Verification

**Files:**
- No source changes unless verification reveals bugs.

- [ ] **Step 1: Start local static server**

Run: `node scripts/serve.mjs dist 4173`

Expected: local URL is available.

- [ ] **Step 2: Verify mobile viewport**

Use the browser at 390px width. Check:

- No broken visible images.
- No horizontal overflow.
- Title fits.
- Search and filters work.
- Card tap opens detail.
- Bottom nav does not cover primary content.

- [ ] **Step 3: Verify desktop viewport**

Use the browser at desktop width. Check:

- Grid expands cleanly.
- Hero remains readable.
- Cards and detail panels are visually coherent.

- [ ] **Step 4: Commit implementation**

Run:

```bash
git add .
git commit -m "Build Rio Pokemon encyclopedia"
```

Expected: commit succeeds on `codex/rio-pokemon-encyclopedia`.
