import { Button as AriaButton, type ButtonProps as AriaButtonProps } from 'react-aria-components/Button';
import { composeRenderProps } from 'react-aria-components/composeRenderProps';
import { Group, type GroupProps } from 'react-aria-components/Group';
import { composeClassName, focusRing, tv } from './tv.js';

export const chip = tv({
	extend: focusRing,
	// The after reaches at least 44 × 44 around the chip, so a small one still takes a finger. Its states are React Aria's
	// data attributes, with the browser's own :hover standing in for an enabled one until React Aria hydrates, as a
	// button's does
	base: [
		'inline-flex cursor-default after:absolute after:top-1/2 after:left-1/2 after:size-full after:min-h-11 after:min-w-11 after:-translate-1/2 items-center transition-[scale,background-color,opacity] duration-fast ease-standard motion-reduce:transition-none [:where(&)]:relative',
		'data-hovered:bg-(--chip-hover-fill,var(--color-surface)) hover:enabled:bg-(--chip-hover-fill,var(--color-surface)) data-pressed:scale-(--chip-press-scale)',
		'data-disabled:bg-bleed/12 data-disabled:text-muted data-disabled:shadow-none',
	],
	variants: {
		// Raised, a chip to tap; outline, a hairline edge with no shadow for a chip sitting inside an already-raised box
		// such as Composer; or dashed, only a dashed edge in its place, as for one that's off and pressed to put back.
		// The border is drawn inside the edge, so all three stay the same size and the ring for keyboard focus is every chip's
		variant: {
			raised: 'bg-(--chip-fill,var(--color-raised)) text-(color:--chip-text,var(--color-ink)) shadow-raised [--shadow-raised-color:var(--chip-shadow)]',
			outline: 'bg-transparent text-(color:--chip-text,var(--color-ink)) before:pointer-events-none before:absolute before:inset-0 before:rounded-[inherit] before:border before:border-bleed/16',
			dashed: 'bg-transparent text-muted before:pointer-events-none before:absolute before:inset-0 before:rounded-[inherit] before:border before:border-dashed before:border-bleed/24',
		},
		// Small and medium share the label's 16px line, so a swatch or 12px icon sits level with the text
		size: {
			small: 'gap-1 rounded-(--chip-small-radius) px-(--chip-small-padding-x) py-(--chip-small-padding-y) font-(family-name:--typeface-body) text-label',
			medium: 'gap-1 rounded-(--chip-medium-radius) px-(--chip-medium-padding-x) py-(--chip-medium-padding-y) font-(family-name:--typeface-body) text-label',
			large: 'gap-1.5 rounded-(--chip-radius) px-(--chip-padding-x) py-(--chip-padding-y) font-(family-name:--typeface-body) text-control',
		},
	},
	defaultVariants: { size: 'large', variant: 'raised' },
});

export interface ChipProps extends AriaButtonProps {
	/** Small is 20px tall and medium 24px, for a value in a table or a line of text. Large, 32px, is a reply to tap */
	size?: 'small' | 'medium' | 'large';
	/** Raised unless set. Outline has only a hairline edge with no shadow; dashed is for a chip that’s off, to press to put back */
	variant?: 'raised' | 'outline' | 'dashed';
}
export type ChipGroupProps = GroupProps;

/** A suggestion to tap, such as a reply in the chat. Several sit in a ChipGroup */
export function Chip({ size, variant, ...props }: ChipProps) {
	return <AriaButton {...props} className={composeRenderProps(props.className, (className) => chip({ size, variant, className }))} />;
}

/** Chips that go together, under a name for screen readers: give it an aria-label, or aria-labelledby */
export function ChipGroup(props: ChipGroupProps) {
	// A chip's reach runs past the gap into the next row, where a later chip's would take a press on this one, so the
	// reaches go under every chip. Isolated, so they stay above what the group sits on
	return <Group {...props} className={composeClassName(props.className, 'isolate flex flex-wrap gap-2 *:after:-z-1')} />;
}
