import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';

const root = process.cwd();
const dist = path.join(root, 'dist');

await rm(dist, { force: true, recursive: true });
await mkdir(dist, { recursive: true });

const index = await readFile(path.join(root, 'index.html'), 'utf8');
const distIndex = index
  .replace('./public/vendor/lucide.min.js', './vendor/lucide.min.js')
  .replace('./src/styles.css', './styles.css')
  .replace('./src/app.js', './app.js');

await writeFile(path.join(dist, 'index.html'), distIndex);
await cp(path.join(root, 'src', 'app.js'), path.join(dist, 'app.js'));
await cp(path.join(root, 'src', 'render.js'), path.join(dist, 'render.js'));
await cp(path.join(root, 'src', 'styles.css'), path.join(dist, 'styles.css'));
await cp(path.join(root, 'src', 'lib'), path.join(dist, 'lib'), { recursive: true });
await cp(path.join(root, 'src', 'data'), path.join(dist, 'data'), { recursive: true });
await cp(path.join(root, 'public', 'type-icons'), path.join(dist, 'type-icons'), { recursive: true });
await cp(path.join(root, 'public', 'vendor'), path.join(dist, 'vendor'), { recursive: true });

console.log(`Built static site at ${dist}`);
