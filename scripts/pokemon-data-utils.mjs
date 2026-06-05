const NAME_OVERRIDES = new Map([
  ['ho-oh', 'Ho-Oh'],
  ['jangmo-o', 'Jangmo-o'],
  ['hakamo-o', 'Hakamo-o'],
  ['kommo-o', 'Kommo-o'],
  ['porygon-z', 'Porygon-Z'],
  ['type-null', 'Type: Null'],
  ['tapu-koko', 'Tapu Koko'],
  ['tapu-lele', 'Tapu Lele'],
  ['tapu-bulu', 'Tapu Bulu'],
  ['tapu-fini', 'Tapu Fini'],
  ['mr-mime', 'Mr. Mime'],
  ['mr-rime', 'Mr. Rime'],
  ['mime-jr', 'Mime Jr.'],
  ['nidoran-f', 'Nidoran♀'],
  ['nidoran-m', 'Nidoran♂'],
]);

const FORM_RULES = [
  { label: 'Mega', test: (name) => name.startsWith('mega-') || name.includes('-mega') },
  { label: 'Primal', test: (name) => name.includes('primal') },
  { label: 'Origin', test: (name) => name.includes('origin') },
  { label: 'Crowned', test: (name) => name.includes('crowned') },
  { label: 'Ultra', test: (name) => name.includes('ultra') },
  { label: 'Rider', test: (name) => name.includes('ice-rider') || name.includes('shadow-rider') },
  { label: 'Therian', test: (name) => name.includes('therian') },
  { label: 'Fusion', test: (name) => name.includes('black') || name.includes('white') || name.includes('dusk-mane') || name.includes('dawn-wings') },
  { label: 'Complete', test: (name) => name.includes('complete') || name.includes('zygarde-10') },
  { label: 'Sky', test: (name) => name.includes('sky') },
  { label: 'Unbound', test: (name) => name.includes('unbound') },
  { label: 'Battle', test: (name) => name.includes('attack') || name.includes('defense') || name.includes('speed') || name.includes('resolute') || name.includes('pirouette') },
  { label: 'Eternamax', test: (name) => name.includes('eternamax') },
  { label: 'Mask', test: (name) => name.includes('wellspring') || name.includes('hearthflame') || name.includes('cornerstone') },
  { label: 'Tera', test: (name) => name.includes('terastal') || name.includes('stellar') },
  { label: 'Gigantamax', test: (name) => name.includes('gmax') },
];

const EXCLUDED_FORM_PREFIXES = [
  'arceus-',
  'genesect-',
  'silvally-',
];

const PREFIX_FORM_SUFFIXES = [
  ['-crowned', 'Crowned'],
  ['-origin', 'Origin'],
  ['-ice-rider', 'Ice Rider'],
  ['-shadow-rider', 'Shadow Rider'],
  ['-dusk-mane', 'Dusk Mane'],
  ['-dawn-wings', 'Dawn Wings'],
  ['-black', 'Black'],
  ['-white', 'White'],
  ['-therian', 'Therian'],
  ['-complete', 'Complete'],
  ['-sky', 'Sky'],
  ['-unbound', 'Unbound'],
  ['-resolute', 'Resolute'],
  ['-pirouette', 'Pirouette'],
  ['-eternamax', 'Eternamax'],
  ['-terastal', 'Terastal'],
  ['-stellar', 'Stellar'],
];

const TYPE_ACTIONS = {
  bug: 'move quickly, find openings, and wear opponents down',
  dark: 'strike from tricky angles and keep opponents guessing',
  dragon: 'bring huge ancient power into battle',
  electric: 'move fast and attack with bright bursts of energy',
  fairy: 'use bright magic and surprising power',
  fighting: 'hit hard up close and keep battling',
  fire: 'burn bright, hit hard, and keep pressure on foes',
  flying: 'move through the air and dodge danger',
  ghost: 'slip around attacks and surprise opponents',
  grass: 'use nature power to heal, trap, or strike',
  ground: 'shake the field and stand strong',
  ice: 'slow opponents down and strike with freezing power',
  normal: 'adapt quickly and keep the battle steady',
  poison: 'wear opponents down with dangerous energy',
  psychic: 'focus, guard itself, and surprise opponents',
  rock: 'stand firm and hit with heavy force',
  steel: 'take big hits and answer with metal power',
  water: 'flow around danger and strike back hard',
};

const FORM_KID_FACTS = {
  'mewtwo-mega-x': 'Mega Mewtwo X is a Mega Evolution built for close-up battles.',
  'mewtwo-mega-y': 'Mega Mewtwo Y is a Mega Evolution that pushes its mind power even higher.',
  'kyogre-primal': 'Primal Kyogre wakes up ancient ocean power.',
  'groudon-primal': 'Primal Groudon wakes up ancient land power.',
  'rayquaza-mega': 'Mega Rayquaza powers up after racing through the sky.',
  'zacian-crowned': 'Crowned Zacian carries a shining sword for battle.',
  'zamazenta-crowned': 'Crowned Zamazenta carries a mighty shield for battle.',
  'eternatus-eternamax': 'Eternamax Eternatus is a huge form filled with wild energy.',
  'necrozma-ultra': 'Ultra Necrozma bursts with bright light power.',
  'hoopa-unbound': 'Unbound Hoopa is bigger, wilder, and harder to stop.',
  'shaymin-sky': 'Sky Shaymin can fly fast and looks braver in this form.',
  'calyrex-ice-rider': 'Ice Rider Calyrex rides with icy strength.',
  'calyrex-shadow-rider': 'Shadow Rider Calyrex rides with ghostly speed.',
};

const FORM_STRONG_FACTS = {
  'mewtwo-mega-x': 'It mixes Psychic focus with Fighting strength, so it can strike with mind power and muscle.',
  'mewtwo-mega-y': 'It leans into pure Psychic power, making its mind attacks feel even sharper.',
  'kyogre-primal': 'It turns rain and Water power into a huge ocean-force attack.',
  'groudon-primal': 'It brings sun and Ground power together like a walking volcano.',
  'rayquaza-mega': 'It combines Dragon power and sky speed into one of the strongest forms.',
  'zacian-crowned': 'Its sword style makes Fairy and Steel attacks feel quick and heroic.',
  'zamazenta-crowned': 'Its shield style helps it stand firm and protect the battle.',
  'eternatus-eternamax': 'Its giant shape makes every attack feel like a boss battle.',
  'necrozma-ultra': 'Its light power bursts out fast, bright, and hard to block.',
  'hoopa-unbound': 'Its portals and Dark power make it feel sneaky and huge at the same time.',
  'shaymin-sky': 'Its Sky form trades calm grass power for speed and bravery.',
  'calyrex-ice-rider': 'It battles like a king on a frozen charger, strong and steady.',
  'calyrex-shadow-rider': 'It battles like a king on a ghostly charger, quick and clever.',
};

const KID_FACTS = {
  arceus: 'Arceus is said to be connected to the beginning of the Pokemon world.',
  cosmog: 'Cosmog is tiny, light, and full of mystery.',
  cosmoem: 'Cosmoem stores energy inside its tiny body while it gets ready to evolve.',
  deoxys: 'Deoxys came from space and can change its body for battle.',
  dialga: 'Dialga is a legendary Pokemon connected to time.',
  eternatus: 'Eternatus came from a meteor and holds strange dragon energy.',
  giratina: 'Giratina is a mysterious Pokemon from another world.',
  groudon: 'Groudon is a legendary Pokemon said to shape the land.',
  hoopa: 'Hoopa can use rings to move things from far away.',
  kyogre: 'Kyogre is a legendary Pokemon said to rule the sea.',
  lunala: 'Lunala shines like the moon and soars through the night.',
  mew: 'Mew is playful, rare, and said to know many moves.',
  mewtwo: 'Mewtwo is a powerful Pokemon made from Mew DNA.',
  necrozma: 'Necrozma searches for light and can become very powerful.',
  ogerpon: 'Ogerpon wears masks that change how it battles.',
  palkia: 'Palkia is a legendary Pokemon connected to space.',
  rayquaza: 'Rayquaza flies high above the clouds and watches the sky.',
  solgaleo: 'Solgaleo shines like the sun and charges ahead bravely.',
  terapagos: 'Terapagos has a sparkling shell filled with crystal energy.',
  'chi-yu': 'Chi-Yu is a tiny dark Pokemon with fiery beads.',
  'chien-pao': 'Chien-Pao is a fast dark Pokemon with icy sword-like fangs.',
  'ting-lu': 'Ting-Lu is a heavy dark Pokemon with a giant bowl-like head.',
  'wo-chien': 'Wo-Chien is a dark grass Pokemon wrapped in old wooden tablets.',
  yveltal: 'Yveltal is a dark legendary Pokemon with huge wings.',
  zacian: 'Zacian is a heroic Pokemon that fights with sword-like power.',
  zamazenta: 'Zamazenta is a heroic Pokemon that protects with shield-like power.',
  zygarde: 'Zygarde watches nature and gathers cells to change form.',
};

const FORM_CATEGORY_FACTS = {
  Battle: {
    kid: (entry) => `${entry.name} changes shape to focus on a different battle skill.`,
    strong: (entry) => `${entry.name} is tuned for one job, so its battle style feels sharper.`,
  },
  Complete: {
    kid: (entry) => `${entry.name} is a bigger form that brings more pieces together.`,
    strong: (entry) => `${entry.name} feels sturdy because more of its power is awake.`,
  },
  Crowned: {
    kid: (entry) => `${entry.name} carries royal battle gear.`,
    strong: (entry) => `${entry.name} uses its royal gear to hit harder and stand out.`,
  },
  Eternamax: {
    kid: (entry) => `${entry.name} is a gigantic form full of wild energy.`,
    strong: (entry) => `${entry.name} feels like a final-boss form with huge power.`,
  },
  Fusion: {
    kid: (entry) => `${entry.name} combines two powers into one form.`,
    strong: (entry) => `${entry.name} blends two strengths, making its attacks feel heavier.`,
  },
  Gigantamax: {
    kid: (entry) => `${entry.name} grows huge in its Gigantamax form.`,
    strong: (entry) => `${entry.name} uses giant-size power to make battles feel massive.`,
  },
  Mask: {
    kid: (entry) => `${entry.name} wears a mask that changes its power.`,
    strong: (entry) => `${entry.name} uses its mask to switch up the battle plan.`,
  },
  Mega: {
    kid: (entry) => `${entry.name} is a Mega Evolution with a new battle style.`,
    strong: (entry) => `${entry.name} powers up fast and makes the fight feel more intense.`,
  },
  Origin: {
    kid: (entry) => `${entry.name} shows an older, legendary shape.`,
    strong: (entry) => `${entry.name} feels ancient, powerful, and harder to knock back.`,
  },
  Primal: {
    kid: (entry) => `${entry.name} wakes up ancient power from long ago.`,
    strong: (entry) => `${entry.name} turns old legendary energy into huge attacks.`,
  },
  Rider: {
    kid: (entry) => `${entry.name} rides with a partner and changes how it battles.`,
    strong: (entry) => `${entry.name} gets extra speed and force from its rider form.`,
  },
  Sky: {
    kid: (entry) => `${entry.name} becomes faster and braver in the sky.`,
    strong: (entry) => `${entry.name} uses sky speed to make quick, sharp moves.`,
  },
  Tera: {
    kid: (entry) => `${entry.name} shines with Terastal energy.`,
    strong: (entry) => `${entry.name} uses crystal power to make the battle sparkle and hit hard.`,
  },
  Therian: {
    kid: (entry) => `${entry.name} changes into a more animal-like form.`,
    strong: (entry) => `${entry.name} moves differently, giving it a fresh battle rhythm.`,
  },
  Ultra: {
    kid: (entry) => `${entry.name} bursts open with bright power.`,
    strong: (entry) => `${entry.name} uses light energy to attack with scary speed.`,
  },
  Unbound: {
    kid: (entry) => `${entry.name} lets loose more of its hidden power.`,
    strong: (entry) => `${entry.name} feels bigger, trickier, and tougher to stop.`,
  },
};

function titleWord(word) {
  if (['x', 'y'].includes(word)) return word.toUpperCase();
  if (word === '10') return '10%';
  if (word === '50') return '50%';
  return `${word.charAt(0).toUpperCase()}${word.slice(1)}`;
}

export function formatPokemonName(rawName) {
  if (!rawName) return '';
  const name = rawName.toLowerCase();

  if (NAME_OVERRIDES.has(name)) return NAME_OVERRIDES.get(name);

  if (name.startsWith('mega-')) {
    return `Mega ${formatPokemonName(name.replace(/^mega-/, ''))}`;
  }

  if (name.includes('-mega')) {
    const [base, suffix = ''] = name.split('-mega');
    return `Mega ${formatPokemonName(base)}${suffix ? ` ${suffix.replace(/^-/, '').split('-').map(titleWord).join(' ')}` : ''}`;
  }

  if (name.endsWith('-primal')) {
    return `Primal ${formatPokemonName(name.replace(/-primal$/, ''))}`;
  }

  const prefixForm = PREFIX_FORM_SUFFIXES.find(([suffix]) => name.endsWith(suffix));
  if (prefixForm) {
    const [suffix, label] = prefixForm;
    return `${label} ${formatPokemonName(name.slice(0, -suffix.length))}`;
  }

  return name
    .split('-')
    .map((part) => NAME_OVERRIDES.get(part) ?? titleWord(part))
    .join(' ');
}

export function getFormCategory(rawName) {
  const name = rawName.toLowerCase();
  const rule = FORM_RULES.find((candidate) => candidate.test(name));
  return rule?.label ?? null;
}

export function shouldIncludeVariety({ name, isDefault }) {
  if (isDefault) return true;
  const normalized = name.toLowerCase();
  if (EXCLUDED_FORM_PREFIXES.some((prefix) => normalized.startsWith(prefix))) {
    return false;
  }
  return getFormCategory(normalized) !== null;
}

export function cleanFlavorText(text) {
  const normalized = String(text ?? '')
    .replace(/[\n\f\r]+/g, ' ')
    .replace(/\s+/g, ' ')
    .replace(/\s+([,.!?;:])/g, '$1')
    .trim();

  const sentenceMatch = normalized.match(/^.*?[.!?](?:\s|$)/);
  return (sentenceMatch?.[0] ?? normalized).trim();
}

export function generationLabel(generationName) {
  const generation = generationName?.replace('generation-', '').toUpperCase();
  return generation ? `Generation ${generation}` : 'Unknown Generation';
}

export function selectEnglishFlavor(entries = []) {
  const englishEntries = entries.filter((entry) => entry.language?.name === 'en');
  const preferred = [...englishEntries].reverse().find((entry) => entry.flavor_text);
  return cleanFlavorText(preferred?.flavor_text ?? '');
}

export function buildKidFact(entry) {
  if (entry.formCategory) {
    return FORM_KID_FACTS[entry.slug] ?? FORM_CATEGORY_FACTS[entry.formCategory]?.kid(entry) ?? `${entry.name} has a different form and a different battle style.`;
  }
  if (KID_FACTS[entry.slug]) {
    return KID_FACTS[entry.slug];
  }
  if (entry.flavorText) {
    const namedFlavor = entry.flavorText
      .replaceAll('This Pokémon', entry.name)
      .replaceAll('this Pokémon', entry.name)
      .replaceAll('The Pokémon', entry.name)
      .replaceAll('the Pokémon', entry.name)
      .replaceAll('Pokémon', 'Pokemon');

    if (namedFlavor.length <= 118) {
      return namedFlavor;
    }
  }
  const typeText = entry.types.map((type) => formatPokemonName(type)).join(' and ');
  return `${entry.name} is a rare ${entry.category} Pokemon with ${typeText} power.`;
}

export function buildStrongFact(entry) {
  const typeText = entry.types.map((type) => formatPokemonName(type)).join(' and ');
  if (entry.formCategory) {
    return FORM_STRONG_FACTS[entry.slug] ?? FORM_CATEGORY_FACTS[entry.formCategory]?.strong(entry) ?? `${entry.name} changes how its ${typeText} power works in battle.`;
  }

  if (entry.types.length === 1) {
    const [type] = entry.types;
    return `${entry.name} uses ${typeText} power to ${TYPE_ACTIONS[type] ?? 'battle in its own special way'}.`;
  }

  return `${entry.name} blends ${typeText} power, giving it more than one way to win a battle.`;
}
