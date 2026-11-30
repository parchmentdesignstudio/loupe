// Parchment's tv(), tailwind-variants' lite entry, which joins a recipe's classes without merging them. It leaves
// tailwind-merge out of a site's script, as a merge only ever had to pick between classes that set the same property,
// and a recipe has none: its variants, and its states on their data attributes, keep any two that would apart
import { composeRenderProps } from 'react-aria-components/composeRenderProps';
import { createTV } from 'tailwind-variants/lite';

export const tv = createTV();

/**
 * When the focus ring shows, without where it sits or its colour, for a ring that sets its own, such as a table
 * cell's, which sits inside it. focusRing is this with the usual ones
 */
export const focusOutline = tv({
	base: 'focus-visible:not-data-focused:outline-2 data-focus-visible:outline-2 data-[show-focus]:outline-2',
	variants: {
		isFocusVisible: {
			false: 'outline-0',
			true: 'outline-2',
		},
	},
	defaultVariants: {
		isFocusVisible: false,
	},
});

/**
 * The focus ring every control shares, shown for keyboard focus only, where React Aria sets data-focus-visible. Until
 * it hydrates, the browser's own :focus-visible shows it instead. That gives way once React Aria marks the control
 * data-focused, as React Aria judges by the last interaction anywhere on the page and the browser by its own rules, so
 * the two can differ, such as for focus moved by a script. Set data-show-focus on a control to show its ring without
 * focus, as a preview or a screenshot needs. Where the ring is on something inside, such as a checkbox's box or a
 * field, that shows it. isFocusVisible is for a site's own component that hands React Aria's state to it, and is
 * false unless it's given. It sits --focus-ring-offset outside the control
 */
export const focusRing = tv({
	extend: focusOutline,
	base: 'outline-offset-(--focus-ring-offset) outline-ink forced-colors:outline-[Highlight]',
});

/**
 * A className prop, a string or a function of React Aria's render props, added to a component's own classes. It's
 * joined rather than merged, so a class that sets what one of the component's own sets doesn't replace it: restyle a
 * component with its tokens, such as --button-radius
 */
export function composeClassName<T>(className: string | ((values: T) => string) | undefined, own: string): string | ((values: T) => string) {
	return composeRenderProps(className, (given) => (given ? `${own} ${given}` : own));
}
