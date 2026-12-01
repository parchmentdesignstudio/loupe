// Builds one of Loupe's tools into the preview's site, in a folder of its own, so it's served beside the preview as
// /favicon. Run after the preview's own build, which empties dist: node preview/tool.mjs favicon
import { resolve } from 'node:path';
import { build } from 'vite';

const name = process.argv[2];
if (!name) throw new Error('Name a tool, as: node preview/tool.mjs favicon');

await build({
	root: resolve(import.meta.dirname, '../../../tools', name),
	// Its files are fetched from its own folder, so they can't be taken for the preview's
	base: `/${name}/`,
	build: { outDir: resolve(import.meta.dirname, 'dist', name), emptyOutDir: true },
});
