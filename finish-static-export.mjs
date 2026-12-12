import { copyFileSync, mkdirSync } from 'node:fs';
import { resolve } from 'node:path';

// GitHub Pages can canonicalize collection URLs to directories that already
// contain media assets or individual pages. Serve both URL forms identically.
for (const route of ['archive', 'music', 'conversations']) {
  const directory = resolve('dist/client', route);
  mkdirSync(directory, { recursive: true });
  copyFileSync(resolve('dist/client', route + '.html'), resolve(directory, 'index.html'));
}
console.log('Collection directory indexes prepared.');

// The chapter pages ship in public/, outside the app router.
await import('./ronin-sequence.mjs');
