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
    return `${entry.name} is a special ${entry.formCategory} form with extra strong power.`;
  }
  if (entry.flavorText) {
    return entry.flavorText;
  }
  return `${entry.name} is a rare ${entry.category} Pokemon with strong ${entry.types[0]} power.`;
}

export function buildStrongFact(entry) {
  const typeText = entry.types.map((type) => formatPokemonName(type)).join(' and ');
  if (entry.formCategory) {
    return `${entry.formCategory} power makes this form feel even stronger.`;
  }
  return `Its ${typeText} power makes it a strong pick.`;
}
