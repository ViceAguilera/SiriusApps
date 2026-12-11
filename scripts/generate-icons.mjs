// Genera los íconos de la PWA en public/ a partir de las fuentes SVG de src/assets/brand/.
// Uso: npm run icons (los PNG resultantes se versionan; no corre en el build).
import { copyFile, readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const brand = new URL('../src/assets/brand/', import.meta.url);
const pub = new URL('../public/', import.meta.url);

const any = await readFile(new URL('icon.svg', brand));
const maskable = await readFile(new URL('icon-maskable.svg', brand));

const outputs = [
  [any, 64, 'pwa-64x64.png'],
  [any, 192, 'pwa-192x192.png'],
  [any, 512, 'pwa-512x512.png'],
  [maskable, 192, 'maskable-icon-192x192.png'],
  [maskable, 512, 'maskable-icon-512x512.png'],
  // iOS pinta de negro la transparencia: el apple-touch-icon va a sangre.
  [maskable, 180, 'apple-touch-icon-180x180.png'],
];

for (const [svg, size, name] of outputs) {
  await sharp(svg, { density: 300 }).resize(size, size).png().toFile(fileURLToPath(new URL(name, pub)));
  console.log(`public/${name}`);
}

await copyFile(new URL('icon.svg', brand), new URL('favicon.svg', pub));
console.log('public/favicon.svg');
