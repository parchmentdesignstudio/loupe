import { RouterProvider } from 'react-aria';
import { Collection } from 'react-aria-components/Collection';
import { Form } from 'react-aria-components/Form';
import { I18nProvider } from 'react-aria-components/I18nProvider';
import { describe, expect, it } from 'vitest';
import * as barrel from '../src/index.js';

// The tests import each component from its own module, so vitest --changed runs only the tests a change reaches. These
// check that what a site imports from @parchment/ui still holds everything those modules make for it

// Every module, but for the two with entries of their own, @parchment/ui/docs and @parchment/ui/shiki, and the parts
// components share among themselves
const modules = import.meta.glob<Record<string, unknown>>(['../src/*.{ts,tsx}', '!../src/{index,docs,shiki,glyphs,media,arriving}.{ts,tsx}'], { eager: true });

// What a module exports for the library itself, its other components, the preview or the tests, rather than for a site
const own: Record<string, string[]> = {
	Breadcrumbs: ['crumbsToHide'],
	Checkbox: ['choice', 'choiceRing'],
	Code: ['code', 'withoutNotes'],
	ColorSwatch: ['checkerboard'],
	DateField: ['DateSegments'],
	Drawer: ['resizePushDrawer'],
	Field: ['boxField', 'boxLabel', 'readOnly'],
	Keyboard: ['KeyboardVariantContext'],
	ListBox: ['option', 'section', 'truncateText'],
	NumberField: ['numberField'],
	parseAnyColor: ['fromOklch'],
	Sources: ['sourcesThatFit'],
	Swatch: ['checkerboard', 'swatchStyle'],
	tv: ['focusOutline'],
};

describe('@parchment/ui', () => {
	it('exports everything its modules make for a site', () => {
		const missing = Object.entries(modules).flatMap(([path, module]) => {
			const name = path.replace(/^.*\/|\.tsx?$/g, '');
			return Object.keys(module)
				.filter((exported) => !own[name]?.includes(exported) && (barrel as Record<string, unknown>)[exported] !== module[exported])
				.map((exported) => `${exported} from ${name}`);
		});
		expect(missing).toEqual([]);
	});

	it('passes on React Aria’s Collection, Form, I18nProvider and RouterProvider as they are', () => {
		expect(barrel.Collection).toBe(Collection);
		expect(barrel.Form).toBe(Form);
		expect(barrel.I18nProvider).toBe(I18nProvider);
		expect(barrel.RouterProvider).toBe(RouterProvider);
	});
});
