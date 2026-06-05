import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';

const TYPES = [
  'normal',
  'fire',
  'water',
  'electric',
  'grass',
  'ice',
  'fighting',
  'poison',
  'ground',
  'flying',
  'psychic',
  'bug',
  'rock',
  'ghost',
  'dragon',
  'dark',
  'steel',
  'fairy',
];

const outputDir = path.join(process.cwd(), 'public', 'type-icons');
const iconBaseUrl = 'https://raw.githubusercontent.com/duiker101/pokemon-type-svg-icons/master/icons';

await mkdir(outputDir, { recursive: true });

await Promise.all(
  TYPES.map(async (type) => {
    const response = await fetch(`${iconBaseUrl}/${type}.svg`);
    if (!response.ok) {
      throw new Error(`Failed to fetch ${type} icon: ${response.status}`);
    }
    const svg = await response.text();
    await writeFile(path.join(outputDir, `${type}.svg`), svg);
  }),
);

console.log(`Synced ${TYPES.length} type icons to ${outputDir}`);
