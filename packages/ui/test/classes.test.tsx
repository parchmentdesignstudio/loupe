// A component's classes are joined, not merged, so two that set the same thing would leave the stylesheet's order to
// pick between them. Every recipe is caught as it's made, and each combination of its variants is checked against the
// merge Loupe used to run, which drops the earlier of two such classes: nothing should be dropped. Two can still set
// the same thing in different states, as data-hovered:bg-bleed/4 and data-pressed:bg-bleed/12 do
import { extendTailwindMerge } from 'tailwind-variants/config';
import { describe, expect, it, vi } from 'vitest';

type Recipe = ((props?: Record<string, unknown>) => unknown) & { variants?: Record<string, Record<string, unknown>> };

const made = vi.hoisted(() => [] as Recipe[]);
vi.mock('../src/tv.js', async (original) => {
	const real = await original<typeof import('../src/tv.js')>();
	const tv = ((...args: Parameters<typeof real.tv>) => {
		const recipe = real.tv(...args);
		made.push(recipe as unknown as Recipe);
		return recipe;
	}) as typeof real.tv;
	made.push(real.focusOutline as unknown as Recipe, real.focusRing as unknown as Recipe);
	return { ...real, tv };
});

// The merge as Loupe had it, taught the tokens' class names
const merge = extendTailwindMerge({
	extend: {
		theme: {
			text: ['body', 'control', 'label', 'title'],
			ease: ['standard', 'move', 'exit', 'spring'],
			shadow: ['raised', 'field', 'button', 'button-lifted', ...['primary', 'quiet', 'danger'].flatMap((variant) => [`button-${variant}`, `button-${variant}-lifted`, `button-${variant}-bevel`]), 'floating', 'overlay', 'invalid', 'handle', 'panel'],
		},
		classGroups: { duration: [{ duration: ['fast', 'base', 'slow'] }] },
	},
});

// Every combination of a recipe's variants, each left out as well, as a call that doesn't give it
function combinations(variants: Record<string, Record<string, unknown>> = {}) {
	let all: Record<string, unknown>[] = [{}];
	for (const [name, options] of Object.entries(variants)) {
		const values = Object.keys(options).map((option) => (option === 'true' ? true : option === 'false' ? false : option));
		all = all.flatMap((combination) => [combination, ...values.map((value) => ({ ...combination, [name]: value }))]);
	}
	return all;
}

describe('recipes', () => {
	it('set each thing once, in every combination of their variants', async () => {
		await Promise.all([import('../src/index.js'), import('../src/docs.js'), import('../src/shiki.js')]);
		expect(made.length).toBeGreaterThan(100);
		const twice: string[] = [];
		for (const recipe of new Set(made)) {
			for (const combination of combinations(recipe.variants)) {
				const out = recipe(combination);
				const slots = typeof out === 'string' ? { base: out } : Object.fromEntries(Object.entries(out as Record<string, () => string>).map(([slot, fn]) => [slot, fn()]));
				for (const [slot, classes] of Object.entries(slots)) {
					const kept = new Set(merge(classes).split(' '));
					const dropped = classes.split(' ').filter((one) => one && !kept.has(one));
					if (dropped.length) twice.push(`${slot} ${JSON.stringify(combination)}: ${dropped.join(' ')} in ${classes.slice(0, 80)}`);
				}
			}
		}
		expect(twice).toEqual([]);
	});
});
