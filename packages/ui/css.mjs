#!/usr/bin/env node
// Writes css, for a site that takes only the components it uses. tokens.css and base.css end with @source "./lib",
// so Tailwind reads every component and a site gets all their classes. css has each of the two without that line,
// and a sheet per component that has Tailwind read its file in lib and each file that brings in, which are what it
// draws with. They're made from lib's own imports, so they can't drift from it. The build writes them after lib, and
// test/css.test.tsx fails when they're out of date
//
//   pnpm --filter @parchment/ui build

import { mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const root = import.meta.dirname;
const lib = join(root, 'lib');

/** Every sheet css holds, by file name, made from lib and the two sheets at the package's root */
export function sheets() {
	const files = new Set(readdirSync(lib).filter((name) => name.endsWith('.js')));
	const read = (file) => readFileSync(join(lib, file), 'utf8');

	// The files in lib a file imports, by import, export from or import(), as one it loads later still draws on the page
	const imports = (file) =>
		[...read(file).matchAll(/\b(?:from|import)\s*\(?\s*'(\.[^']*)'/g)].map(([, specifier]) => {
			const name = /^\.\/([\w-]+\.js)$/.exec(specifier)?.[1];
			if (!name) throw new Error(`lib/${file} imports ${specifier}, outside lib's one folder, which css.mjs can't follow`);
			if (!files.has(name)) throw new Error(`lib/${file} imports ${specifier}, which lib doesn't have. Run pnpm --filter @parchment/ui build`);
			return name;
		});
	const reach = (file, seen = new Set()) => {
		if (seen.has(file)) return seen;
		seen.add(file);
		for (const next of imports(file)) reach(next, seen);
		return seen;
	};

	// A sheet for each file index.js exports a component from, whose name starts with a capital, as Button's does where
	// button is its recipe, and one for docs.js, the docs entry
	const components = new Set();
	for (const [, names, file] of read('index.js').matchAll(/export \{([^}]*)\} from '\.\/([\w-]+\.js)'/g)) {
		if (names.split(',').some((name) => /^[A-Z]/.test(name.trim().split(/\s+as\s+/).pop()))) components.add(file);
	}
	components.add('docs.js');

	// Stylesheets in styles/ that belong to specific components rather than every page. Root tokens.css still imports
	// them for sites taking everything at once; css/tokens.css leaves them out and each component's sheet imports its own
	const componentStyles = {
		'Code.js': ['styles/code.css'],
		'Prose.js': ['styles/prose.css'],
		'Quote.js': ['styles/prose.css'],
	};
	const ownedStyles = new Set(Object.values(componentStyles).flat());

	const css = new Map();
	for (const sheet of ['tokens.css', 'base.css']) {
		// Only imports and the @source, so anything else stops the build rather than going missing from css
		const imported = readFileSync(join(root, sheet), 'utf8')
			.replace(/\/\*[\s\S]*?\*\//g, '')
			.split(';')
			.map((statement) => statement.trim())
			.filter((statement) => statement && statement !== '@source "./lib"')
			.map((statement) => {
				const path = /^@import '\.\/([^']+)'$/.exec(statement)?.[1];
				if (!path) throw new Error(`${sheet} has ${statement}, which css.mjs doesn't know how to carry into css/${sheet}. Teach it there`);
				return path;
			})
			.filter((path) => !ownedStyles.has(path))
			.map((path) => `@import '../${path}';\n`);
		css.set(sheet, `/* ${sheet} without @source "./lib", so Tailwind reads none of the components until a site imports the sheet here\n   for each one it uses. Made from ${sheet} by pnpm --filter @parchment/ui build */\n${imported.join('')}`);
	}
	for (const file of components) {
		const sources = [file, ...[...reach(file)].filter((each) => each !== file).toSorted()];
		const styles = [...new Set(sources.flatMap((each) => componentStyles[each] ?? []))].toSorted();
		const importsText = styles.map((each) => `@import '../${each}';\n`).join('');
		css.set(file.replace(/\.js$/, '.css'), `/* Tailwind reads ${file} and each file it brings in, for the classes they draw with and no others.\n   Made from lib by pnpm --filter @parchment/ui build */\n${importsText}${sources.map((each) => `@source "../lib/${each}";\n`).join('')}`);
	}
	return css;
}

if (process.argv[1] === import.meta.filename) {
	const folder = join(root, 'css');
	const written = sheets();
	mkdirSync(folder, { recursive: true });
	for (const name of readdirSync(folder)) if (!written.has(name)) rmSync(join(folder, name));
	for (const [name, text] of written) writeFileSync(join(folder, name), text);
}
