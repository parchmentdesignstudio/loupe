import { Children, Fragment, type ReactElement, type ReactNode, isValidElement } from 'react';
import { Button as AriaButton, type ButtonProps as AriaButtonProps } from 'react-aria-components/Button';
import { composeRenderProps } from 'react-aria-components/composeRenderProps';
import { Group, type GroupProps } from 'react-aria-components/Group';
import { composeClassName, focusRing, tv } from './tv.js';

export const chip = tv({
	extend: focusRing,
	// The after reaches at least 44 × 44 around the chip, so a small one still takes a finger. Its states are React Aria's
	// data attributes, with the browser's own :hover standing in for an enabled one until React Aria hydrates, as a
	// button's does. Either side tucks in when an icon, FileBadge or Swatch sits at that edge, as a button does
	base: [
		'inline-flex cursor-default after:absolute after:top-1/2 after:left-1/2 after:size-full after:min-h-11 after:min-w-11 after:-translate-1/2 items-center ps-(--chip-px) pe-(--chip-px) transition-[scale,background-color,opacity] duration-fast ease-standard motion-reduce:transition-none [:where(&)]:relative',
		'has-[>:first-child:is(svg,[data-file-badge],[data-swatch])]:ps-(--chip-icon-px) has-[>:last-child:is(svg,[data-file-badge],[data-swatch])]:pe-(--chip-icon-px)',
		'data-hovered:bg-(--chip-hover-fill,var(--color-surface)) hover:enabled:bg-(--chip-hover-fill,var(--color-surface)) data-pressed:scale-(--chip-press-scale)',
		'data-disabled:bg-bleed/12 data-disabled:text-muted data-disabled:shadow-none',
	],
	variants: {
		// Raised, a chip to tap; outline, a hairline edge with no shadow for a chip sitting inside an already-raised box
		// such as Composer; or dashed, only a dashed edge in its place, as for one that's off and pressed to put back.
		// The border is drawn inside the edge, so all three stay the same size and the ring for keyboard focus is every chip's
		variant: {
			raised: 'bg-(--chip-fill,var(--color-raised)) text-(color:--chip-text,var(--color-ink)) shadow-raised [--shadow-raised-color:var(--chip-shadow)]',
			outline: 'bg-transparent text-(color:--chip-text,var(--color-ink)) before:pointer-events-none before:absolute before:inset-0 before:rounded-[inherit] before:border before:border-bleed/12',
			dashed: 'bg-transparent text-muted before:pointer-events-none before:absolute before:inset-0 before:rounded-[inherit] before:border before:border-dashed before:border-bleed/24',
		},
		// Small and medium share the label's 16px line, so a swatch or icon sits level with the text. Each size matches a
		// FileBadge's height and corner radius to its inset so the badge sits concentric inside the chip (3px + 3px = 6px
		// on small, 4px + 4px = 8px on medium)
		size: {
			small: 'gap-1 rounded-(--chip-small-radius) py-(--chip-small-padding-y) font-(family-name:--typeface-body) text-label [--chip-icon-px:var(--chip-small-icon-padding-x)] [--chip-px:var(--chip-small-padding-x)] [--file-badge-radius:0.1875rem]',
			medium: 'gap-1 rounded-(--chip-medium-radius) py-(--chip-medium-padding-y) font-(family-name:--typeface-body) text-label [--chip-icon-px:var(--chip-medium-icon-padding-x)] [--chip-px:var(--chip-medium-padding-x)] [--file-badge-line-height:1rem]',
			large: 'gap-1.5 rounded-(--chip-radius) py-(--chip-padding-y) font-(family-name:--typeface-body) text-control [--chip-icon-px:var(--chip-icon-padding-x)] [--chip-px:var(--chip-padding-x)] [--file-badge-line-height:1rem]',
		},
	},
	defaultVariants: { size: 'large', variant: 'raised' },
});

// Flatten Fragments and wrap bare text/numbers in <span> whenever elements sit beside them, so CSS :first-child and
// :last-child know accurately which edge holds an icon, badge or swatch (text nodes don't count as element siblings)
function flatten(nodes: ReactNode): ReactNode[] {
	return Children.toArray(nodes).flatMap((child) => (isValidElement(child) && child.type === Fragment ? flatten((child as ReactElement<{ children?: ReactNode }>).props.children) : [child]));
}

function wrapLabels(nodes: ReactNode): ReactNode {
	const list = flatten(nodes);
	if (!list.some((child) => isValidElement(child))) return nodes;
	return list.map((child, index) => (typeof child === 'string' || typeof child === 'number' ? <span key={index}>{child}</span> : child));
}

export interface ChipProps extends AriaButtonProps {
	/** Small is 20px tall and medium 24px, for a value in a table or a line of text. Large, 32px, is a reply to tap */
	size?: 'small' | 'medium' | 'large';
	/** Raised unless set. Outline has only a hairline edge with no shadow; dashed is for a chip that’s off, to press to put back */
	variant?: 'raised' | 'outline' | 'dashed';
}
export type ChipGroupProps = GroupProps;

/** A suggestion to tap, such as a reply in the chat. Several sit in a ChipGroup */
export function Chip({ size, variant, children, ...props }: ChipProps) {
	return (
		<AriaButton {...props} className={composeRenderProps(props.className, (className) => chip({ size, variant, className }))}>
			{composeRenderProps(children, (resolved) => wrapLabels(resolved))}
		</AriaButton>
	);
}

/** Chips that go together, under a name for screen readers: give it an aria-label, or aria-labelledby */
export function ChipGroup(props: ChipGroupProps) {
	// A chip's reach runs past the gap into the next row, where a later chip's would take a press on this one, so the
	// reaches go under every chip. Isolated, so they stay above what the group sits on. items-center keeps mixed sizes
	// at their own heights instead of stretching small chips to match taller peers
	return <Group {...props} className={composeClassName(props.className, 'isolate flex flex-wrap items-center gap-2 *:after:-z-1')} />;
}
