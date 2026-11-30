// Code the preview shows that's known before it runs, highlighted as the preview builds, so it shows with its colours at
// once and the browser fetches Shiki only for code that changes as you play. The Code playground's samples are
// virtual:highlighted-code, each page's import line and the Code card's sample are virtual:highlighted-snippets, and a
// file imported with ?highlighted=js, as a skill's script is, comes as its HTML. Highlighted again as any of them, or
// the theme, changes
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { parseAst } from 'vite';

const id = 'virtual:highlighted-code';
const loaded = `\0${id}`;
const snippetsId = 'virtual:highlighted-snippets';
const loadedSnippets = `\0${snippetsId}`;
// Fresh each time, past Node's cache of the modules, so a change to them shows
const fresh = (file) => import(`${pathToFileURL(file).href}?${Date.now()}`);

// Shiki gives up on a line that takes it more than half a second and leaves the rest of it plain. A language's first
// lines take longest, while Shiki builds the patterns they need, so on a busy machine a sample could come out plain.
// Each is read twice, and the second, read with the patterns built, is the one kept
const reading = async (shiki) => {
	const { highlight } = await fresh(shiki);
	return async (code, options) => {
		await highlight(code, options);
		return highlight(code, options);
	};
};

// What each page imports, or says to use, from the entries in stories.tsx that have exports or a usage
function usagesIn(file, usageOf) {
	const found = new Set();
	const walk = (node) => {
		if (Array.isArray(node)) return node.forEach(walk);
		if (!node || typeof node !== 'object') return;
		if (node.type === 'ObjectExpression') {
			const value = (name) => node.properties.find((property) => property.type === 'Property' && property.key.type === 'Identifier' && property.key.name === name)?.value;
			const listed = value('exports');
			const exports = listed?.type === 'ArrayExpression' ? listed.elements.map((element) => element.value) : undefined;
			const usage = value('usage')?.type === 'Literal' ? value('usage').value : undefined;
			if (exports || usage) found.add(usageOf({ exports, usage }));
		}
		for (const child of Object.values(node)) if (child && typeof child === 'object') walk(child);
	};
	walk(parseAst(readFileSync(file, 'utf8'), { lang: 'tsx' }).body);
	return found;
}

export function highlightedCode() {
	let files = [];
	let shiki = '';
	let stories = '';
	let snippets = '';
	return {
		name: 'highlighted-code',
		configResolved(config) {
			shiki = join(config.root, '../src/shiki.ts');
			stories = join(config.root, 'stories.tsx');
			snippets = join(config.root, 'snippets.ts');
			files = [join(config.root, 'playgrounds/code-samples.ts'), shiki, stories, snippets];
		},
		resolveId: (source) => (source === id ? loaded : source === snippetsId ? loadedSnippets : undefined),
		async load(module) {
			if (module === loaded) {
				const [{ samples, markings, mark, highlightKey }, highlight] = await Promise.all([fresh(files[0]), reading(shiki)]);
				const highlighted = {};
				for (const sample of Object.keys(samples))
					for (const marking of markings)
						for (const lineNumbers of [false, true]) {
							const { code, meta } = mark(sample, marking);
							highlighted[highlightKey(sample, marking, lineNumbers)] = await highlight(code, { language: sample, lineNumbers, meta });
						}
				return `export default ${JSON.stringify(highlighted)}`;
			}
			if (module === loadedSnippets) {
				const [{ usageOf, cardSnippet, snippetKey }, highlight] = await Promise.all([fresh(snippets), reading(shiki)]);
				const highlighted = {};
				for (const code of [...usagesIn(stories, usageOf), cardSnippet]) highlighted[snippetKey('tsx', code)] = await highlight(code, { language: 'tsx' });
				return `export default ${JSON.stringify(highlighted)}`;
			}
			const [file, query] = module.split('?');
			const language = new URLSearchParams(query).get('highlighted');
			if (!language) return;
			const highlight = await reading(shiki);
			return `export default ${JSON.stringify(await highlight(readFileSync(file, 'utf8'), { language }))}`;
		},
		hotUpdate({ file, modules }) {
			if (this.environment.name !== 'client' || !files.includes(file)) return;
			const graph = this.environment.moduleGraph;
			const virtual = [loaded, loadedSnippets].map((each) => graph.getModuleById(each)).filter(Boolean);
			// A file read as its HTML takes a new theme too
			const read = file === shiki ? [...graph.idToModuleMap.values()].filter((module) => module.id?.includes('?highlighted=')) : [];
			for (const module of [...virtual, ...read]) graph.invalidateModule(module);
			return [...modules, ...virtual, ...read];
		},
	};
}
