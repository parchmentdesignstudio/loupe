// Parchment's tv(), with the merge taught the tokens' class names. Otherwise it reads
// text-body (a size) and text-ink (a colour) as the same thing, and drops one, and keeps both of duration-fast and
// duration-base, leaving which wins to the stylesheet's order
import { composeRenderProps } from 'react-aria-components/composeRenderProps';
import { createTV, extendTailwindMerge, type TWMergeConfig } from 'tailwind-variants/config';

const twMergeConfig = {
	extend: {
		theme: {
			text: ['body', 'control', 'label', 'title'],
			ease: ['standard', 'move', 'exit', 'spring'],
			shadow: ['raised', 'button', 'button-lifted', ...['primary', 'quiet', 'danger'].flatMap((variant) => [`button-${variant}`, `button-${variant}-lifted`, `button-${variant}-bevel`]), 'floating', 'overlay', 'invalid'],
		},
		classGroups: {
			duration: [{ duration: ['fast', 'base', 'slow'] }],
		},
	},
} satisfies TWMergeConfig;

export const tv = createTV({ twMergeConfig });

const merge = extendTailwindMerge(twMergeConfig);

/**
 * The focus ring every control shares, shown for keyboard focus only, where React Aria sets data-focus-visible. Until
 * it hydrates, the browser's own :focus-visible shows it instead. That gives way once React Aria marks the control
 * data-focused, as React Aria judges by the last interaction anywhere on the page and the browser by its own rules, so
 * the two can differ, such as for focus moved by a script. Set data-show-focus on a control to show its ring without
 * focus, as a preview or a screenshot needs. Where the ring is on something inside, such as a checkbox's box or a
 * field, that shows it. isFocusVisible is for a site's own component that hands React Aria's state to it
 */
export const focusRing = tv({
	base: 'outline-0 outline-offset-2 outline-ink forced-colors:outline-[Highlight] focus-visible:not-data-focused:outline-2 data-focus-visible:outline-2 data-[show-focus]:outline-2',
	variants: {
		isFocusVisible: {
			true: 'outline-2',
		},
	},
});

/** A className prop, a string or a function of React Aria's render props, merged over a component's own classes */
export function composeClassName<T>(className: string | ((values: T) => string) | undefined, own: string): string | ((values: T) => string) {
	return composeRenderProps(className, (given) => merge(own, given));
}
