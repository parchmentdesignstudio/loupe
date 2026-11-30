import { composeRenderProps } from 'react-aria-components/composeRenderProps';
import { Link as AriaLink, type LinkProps as AriaLinkProps } from 'react-aria-components/Link';
import { focusRing, tv } from './tv.js';

// Its states are React Aria's data attributes. Until React Aria hydrates, the browser's own :hover stands in, on a link
// that isn't disabled, as React Aria doesn't hover one that is
export const link = tv({
	extend: focusRing,
	base: [
		'rounded-(--link-radius) text-(color:--link-text,var(--color-ink))',
		'data-current:font-(--weight-medium) data-current:no-underline',
		'data-disabled:text-muted data-disabled:no-underline',
	],
	variants: {
		// Underlined, as in a sentence, or plain, where it's plainly a link without, as a site's logo or a list of pages
		// is, for the page to style its hover
		variant: {
			underline: [
				'underline decoration-(color:--underline) underline-offset-(--link-underline-offset) [--underline:var(--link-underline,color-mix(in_oklab,var(--color-ink)_32%,transparent))] transition-[text-decoration-color] duration-fast ease-standard motion-reduce:transition-none',
				'data-hovered:[--underline:var(--link-hover-underline,var(--color-ink))] hover:not-data-disabled:[--underline:var(--link-hover-underline,var(--color-ink))]',
			],
			plain: '',
		},
	},
	defaultVariants: { variant: 'underline' },
});

export interface LinkProps extends AriaLinkProps {
	/** Underlined, as in a sentence, or plain, where it's plainly a link without, such as a site's logo. Underlined unless set */
	variant?: 'underline' | 'plain';
}

/** A link to another page, or a place on this one. aria-current="page" marks the page you’re on */
export function Link({ variant, ...props }: LinkProps) {
	return <AriaLink {...props} className={composeRenderProps(props.className, (className) => link({ variant, className }))} />;
}
