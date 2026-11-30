// css is made from lib by the build, for a site that takes only the components it uses. These fail when it's out of
// date, as it is after building lib with tsc alone, and check that a sheet has Tailwind read the files it names,
// wherever a site imports it from, and the tokens without lib none at all
import { readFileSync, readdirSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { compile } from '@tailwindcss/node';
import { Scanner } from '@tailwindcss/oxide';
import { describe, expect, it } from 'vitest';
import { sheets } from '../css.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '..');
const made = sheets();
const rebuild = 'Run pnpm --filter @parchment/ui build';

/** The files in the package Tailwind reads for a site's CSS */
async function readFor(css: string) {
	const compiler = await compile(css, { base: here, onDependency: () => {} });
	const scanner = new Scanner({ sources: compiler.sources });
	scanner.scan();
	return scanner.files.map((file) => relative(root, file)).toSorted();
}

describe('css', () => {
	it('has every sheet lib makes, and no others', () => {
		expect(readdirSync(join(root, 'css')).toSorted(), rebuild).toEqual([...made.keys()].toSorted());
	});

	it('matches lib', () => {
		const stale = [...made].filter(([name, text]) => readFileSync(join(root, 'css', name), 'utf8') !== text).map(([name]) => `css/${name}`);
		expect(stale, `Out of date with lib. ${rebuild}`).toEqual([]);
	});

	it('has Tailwind read a component and what it brings in, and nothing else', async () => {
		const named = [...made.get('Button.css')!.matchAll(/@source "([^"]+)";/g)].map(([, path]) => relative(root, join(root, 'css', path)));
		expect(named[0]).toBe('lib/Button.js');
		expect(await readFor(`@import 'tailwindcss'; @import '../css/tokens.css'; @import '../css/Button.css';`)).toEqual(named.toSorted());
		expect(await readFor(`@import 'tailwindcss'; @import '../css/tokens.css';`)).toEqual([]);
		expect(await readFor(`@import 'tailwindcss'; @import '../css/base.css';`)).toEqual([]);
	});

	it('keeps code and prose styles out of css/tokens.css and brings them in with Code, Prose and Quote', () => {
		expect(made.get('tokens.css')).not.toContain('styles/code.css');
		expect(made.get('tokens.css')).not.toContain('styles/prose.css');
		expect(made.get('Code.css')).toContain(`@import '../styles/code.css';`);
		expect(made.get('Prose.css')).toContain(`@import '../styles/prose.css';`);
		expect(made.get('Quote.css')).toContain(`@import '../styles/prose.css';`);
	});
});
