export function filterPokemon(entries, filters) {
  const query = filters.query.trim().toLowerCase();
  const category = filters.category ?? 'All';
  const form = filters.form ?? 'All';

  return entries.filter((entry) => {
    const matchesQuery =
      !query ||
      entry.name.toLowerCase().includes(query) ||
      entry.slug.toLowerCase().includes(query) ||
      entry.types.some((type) => type.includes(query));
    const matchesCategory = category === 'All' || entry.category === category;
    const matchesForm = form === 'All' || entry.formCategory === form;
    return matchesQuery && matchesCategory && matchesForm;
  });
}

export function findPokemon(entries, slug) {
  return entries.find((entry) => entry.slug === slug) ?? entries[0] ?? null;
}

export function getRelatedForms(entries, entry) {
  if (!entry) return [];
  const explicit = entry.relatedSlugs
    .map((slug) => entries.find((candidate) => candidate.slug === slug))
    .filter(Boolean);

  if (explicit.length > 0) {
    return explicit;
  }

  return entries.filter((candidate) => candidate.speciesId === entry.speciesId && candidate.slug !== entry.slug);
}

export function getTypeIconUrl(type) {
  return `./type-icons/${type}.svg`;
}

export function getPrimaryType(entry) {
  return entry.types[0] ?? 'normal';
}

export function getCategories(entries) {
  return ['All', ...new Set(entries.map((entry) => entry.category))];
}

export function getFormFilters(entries) {
  return ['All', ...new Set(entries.map((entry) => entry.formCategory).filter(Boolean))];
}

export function getStrongPicks(entries) {
  const preferredSlugs = [
    'rayquaza-mega',
    'kyogre-primal',
    'mewtwo-mega-x',
    'zacian-crowned',
    'necrozma-ultra',
    'calyrex-shadow-rider',
  ];
  const picks = preferredSlugs
    .map((slug) => entries.find((entry) => entry.slug === slug))
    .filter(Boolean);
  return picks.length > 0 ? picks : entries.slice(0, 6);
}
