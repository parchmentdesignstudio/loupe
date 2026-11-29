// Each component as a server renders it, before React hydrates the page. Its states are in its CSS, hung on the data
// attributes React Aria sets, so its classes are the same in every state and the server's HTML carries all of them.
// A class a state sets in JavaScript would be baked into that HTML in the state the server saw, as an outline-0 that
// hides the focus ring was. Where a state has a pseudo-class of the browser's own, such as :hover, the HTML styles it
// by that too, so it shows before React Aria hydrates
import { act, render } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import type { ReactElement } from 'react';
import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { Button, Chip, ChipGroup, Link, ToggleButton, ToggleButtonGroup } from '../src/index.js';

const icon = <svg aria-hidden="true" viewBox="0 0 16 16" />;

const cases: Record<string, ReactElement> = {
	Button: (
		<>
			{(['primary', 'secondary', 'quiet', 'danger', 'outline', 'ghost'] as const).map((variant) => (
				<Button key={variant} variant={variant}>
					Save
				</Button>
			))}
			<Button variant="secondary" isDisabled>
				Save
			</Button>
			<Button variant="primary" isPending>
				Save
			</Button>
			<Button variant="ghost" shape="full" size="small" aria-label="Close">
				{icon}
			</Button>
		</>
	),
	Chip: (
		<ChipGroup aria-label="Start with">
			<Chip>A new website</Chip>
			<Chip size="small" isDisabled>
				A logo
			</Chip>
		</ChipGroup>
	),
	Link: (
		<p>
			<Link href="#identity">Brand identity</Link> <Link href="#website" aria-current="page">
				Website
			</Link> <Link href="#print" isDisabled>
				Print
			</Link>
		</p>
	),
	ToggleButtonGroup: (
		<>
			<ToggleButtonGroup aria-label="View" defaultSelectedKeys={['week']}>
				<ToggleButton id="day">Day</ToggleButton>
				<ToggleButton id="week">Week</ToggleButton>
				<ToggleButton id="month" isDisabled>
					Month
				</ToggleButton>
			</ToggleButtonGroup>
			<ToggleButtonGroup aria-label="Style" selectionMode="multiple" defaultSelectedKeys={['bold']}>
				<ToggleButton id="bold">Bold</ToggleButton>
				<ToggleButton id="italic">Italic</ToggleButton>
			</ToggleButtonGroup>
			<ToggleButtonGroup aria-label="Size" isDisabled defaultSelectedKeys={['s']}>
				<ToggleButton id="s">S</ToggleButton>
				<ToggleButton id="m">M</ToggleButton>
			</ToggleButtonGroup>
			<ToggleButton>Grid</ToggleButton>
		</>
	),
};

/** Every element's classes, in the order they sit */
const classesIn = (root: Element) => [root, ...root.querySelectorAll('*')].map((el) => el.getAttribute('class') ?? '');

// A class's variants and its utility, as data-hovered:not-data-pressed:before:from-ink is data-hovered, not-data-pressed
// and before, then from-ink
function parse(token: string) {
	const parts: string[] = [];
	let depth = 0;
	let from = 0;
	for (let at = 0; at < token.length; at++) {
		if ('[('.includes(token[at])) depth++;
		else if ('])'.includes(token[at])) depth--;
		else if (token[at] === ':' && depth === 0) {
			parts.push(token.slice(from, at));
			from = at + 1;
		}
	}
	return { variants: parts.map((variant) => variant.replace(/^((?:group-)?data-)\[([\w-]+)\]/, '$1$2')), utility: token.slice(from) };
}

// Each state a server can't know, by React Aria's data attribute, with the browser's own pseudo-class for it, and the
// guards that keep the pseudo-class to what React Aria would say, which don't count when the two are matched up
const twins: [RegExp, (variant: string) => string][] = [
	[/^data-hovered$/, () => 'hover'],
	[/^group-data-hovered(\/[\w-]+)$/, (variant) => variant.replace('group-data-hovered', 'group-hover')],
	[/^data-focus-visible$/, () => 'focus-visible'],
	[/^group-data-focus-visible(\/[\w-]+)$/, (variant) => variant.replace('group-data-focus-visible', 'group-has-focus-visible')],
];
const isGuard = (variant: string) => /^(?:group-)?not-|^enabled$/.test(variant);
const keyOf = (variants: string[], utility: string, without: string) => [...variants.filter((variant) => variant !== without && !isGuard(variant)), utility].join(':');

/** The classes on an element that style a state by React Aria's data attribute alone, with no pseudo-class to show it before hydration */
function withoutTwin(classes: string) {
	const tokens = classes.split(/\s+/).filter(Boolean).map(parse);
	const missing: string[] = [];
	for (const { variants, utility } of tokens) {
		for (const variant of variants) {
			const twin = twins.find(([pattern]) => pattern.test(variant));
			if (!twin) continue;
			const native = twin[1](variant);
			const key = keyOf(variants, utility, variant);
			if (!tokens.some((other) => other.variants.includes(native) && keyOf(other.variants, other.utility, native) === key)) missing.push([...variants, utility].join(':'));
		}
	}
	return missing;
}

// What React Aria can put in a state: what it renders, apart from the hidden inputs a label stands for
const interactive = (root: Element) => [...root.querySelectorAll<HTMLElement>('[data-rac]')].filter((el) => el.getAttribute('role') !== 'presentation');

// What a keyboard can reach in the server's HTML, and what draws its ring: itself, or the component React Aria renders
// round it, such as a checkbox's label, and what's inside that, such as its box
const focusable = (root: Element) => [...root.querySelectorAll<HTMLElement>('button:not([disabled]), a[href], input:not([type=hidden]):not([disabled]), textarea, [tabindex="0"]')];
const answersToFocus = (classes: string) => classes.split(/\s+/).some((token) => parse(token).variants.some((variant) => /^(?:group-|peer-|in-)?(?:has-)?focus(?:-visible|-within)?(?:\/[\w-]+)?$/.test(variant)));
function ringOf(el: HTMLElement) {
	const component = el.closest('[data-rac]') ?? el;
	return [el, component, ...component.querySelectorAll('*')].some((one) => answersToFocus(one.getAttribute('class') ?? ''));
}

describe('On the server', () => {
	for (const [name, element] of Object.entries(cases)) {
		it(`${name} has the classes it has in every state`, async () => {
			const server = document.createElement('div');
			server.innerHTML = renderToString(element);
			const { container } = render(element);
			// The same classes as the client draws before anything happens
			expect(new Set(classesIn(server))).toEqual(new Set(classesIn(container)));
			const before = new Map([container, ...container.querySelectorAll('*')].map((el) => [el, el.getAttribute('class')]));
			const changed = (what: string) =>
				[...before]
					.filter(([el, classes]) => el.isConnected && el.getAttribute('class') !== classes)
					.map(([el, classes]) => `${what}: <${el.tagName.toLowerCase()}> went from "${classes}" to "${el.getAttribute('class')}"`);
			const user = userEvent.setup();
			const problems: string[] = [];
			for (const el of interactive(container)) {
				const label = `${el.tagName.toLowerCase()} ${el.textContent?.trim() || el.getAttribute('aria-label') || ''}`.trim();
				await user.hover(el);
				problems.push(...changed(`hovering ${label}`));
				await user.pointer({ keys: '[MouseLeft>]', target: el });
				problems.push(...changed(`pressing ${label}`));
				// Off it before letting go, so the press is cancelled rather than acted on
				await user.pointer([{ target: document.body }, { keys: '[/MouseLeft]' }]);
				await user.unhover(el);
			}
			for (let tab = 0; tab < interactive(container).length; tab++) {
				await user.tab();
				problems.push(...changed(`focusing ${document.activeElement?.textContent?.trim() ?? ''} from the keyboard`));
			}
			// Choosing, as a toggle is chosen, is a state too
			for (const el of interactive(container).filter((one) => one.tagName === 'BUTTON' && !one.hasAttribute('disabled'))) {
				await act(() => el.click());
				problems.push(...changed(`pressing ${el.textContent?.trim()}`));
			}
			expect(problems).toEqual([]);
		});

		it(`${name} shows hover and keyboard focus before React hydrates`, () => {
			const server = document.createElement('div');
			server.innerHTML = renderToString(element);
			expect([server, ...server.querySelectorAll('*')].flatMap((el) => withoutTwin(el.getAttribute('class') ?? ''))).toEqual([]);
			expect(focusable(server).filter((el) => !ringOf(el)).map((el) => el.outerHTML.slice(0, 200))).toEqual([]);
		});
	}
});
