import { type ReactNode, createContext, useContext } from 'react';
import { Button, Disclosure as AriaDisclosure, DisclosurePanel as AriaDisclosurePanel, type DisclosurePanelProps as AriaDisclosurePanelProps, type DisclosureProps as AriaDisclosureProps, Heading } from 'react-aria-components/Disclosure';
import { DisclosureGroup as AriaDisclosureGroup, type DisclosureGroupProps as AriaDisclosureGroupProps } from 'react-aria-components/DisclosureGroup';
import type { Size } from './Field.js';
import { ChevronDown, TriangleDown } from './glyphs.js';
import { composeClassName, focusRing, tv } from './tv.js';


// A group hands its size to each disclosure in it, and a disclosure to its header and panel
const SizeContext = createContext<Size>('medium');

// The trigger is a group, so the chevron or triangle in it answers to its states: React Aria's data-hovered, with the
// browser's own :hover standing in until it hydrates on a trigger that isn't disabled, and the aria-expanded React Aria
// gives it, which the server's HTML has too
const trigger = tv({
	extend: focusRing,
	base: 'group/trigger flex w-full cursor-default items-center rounded-sm text-left font-(family-name:--typeface-body) font-(--disclosure-header-font-weight) in-data-[show-focus]:outline-2 data-disabled:text-muted',
	variants: {
		size: {
			medium: 'justify-between gap-4 py-(--disclosure-header-padding-y) text-base',
			// The chevron follows the title, so it stays put when a wider panel opens
			small: 'justify-start py-(--disclosure-header-small-padding-y)',
		},
		// Quiet is a line among others, smaller and muted, as a step in a reply is, with its own gap to the triangle
		variant: {
			default: 'text-ink',
			quiet: 'text-muted',
		},
	},
	compoundVariants: [
		{ size: 'small', variant: 'default', class: 'gap-1.5 text-body' },
		{ size: 'small', variant: 'quiet', class: 'text-label' },
	],
	defaultVariants: { variant: 'default' },
});

const hovered = 'group-data-hovered/trigger:text-ink group-hover/trigger:group-not-data-disabled/trigger:text-ink';

const chevron = ['size-4 shrink-0 fill-none stroke-current stroke-[1.5] text-muted transition-transform duration-base ease-move motion-reduce:transition-none group-aria-expanded/trigger:rotate-180', hovered].join(' ');

// The triangle, as a navigation tree's folder has, drawn at 12px so it sits quietly by the words. It points along the
// line while shut and turns down to open
const triangle = ['size-3 shrink-0 fill-current text-muted transition-transform duration-fast ease-move motion-reduce:transition-none group-not-aria-expanded/trigger:-rotate-90 rtl:group-not-aria-expanded/trigger:rotate-90', hovered].join(' ');

// React Aria sets --disclosure-panel-height as the panel opens and closes, so the height transitions. The padding sits
// inside, so it closes to nothing
const panel = tv({
	slots: {
		base: 'h-(--disclosure-panel-height) overflow-clip transition-[height] duration-base ease-move motion-reduce:transition-none',
		content: '',
	},
	variants: {
		size: {
			medium: { content: 'pb-(--disclosure-panel-padding-bottom)' },
			small: { content: '' },
		},
	},
});

export interface DisclosureGroupProps extends AriaDisclosureGroupProps {
	/** Medium for questions and answers, divided by lines. Small for navigation, or a title over its description */
	size?: Size;
}

/** Disclosures that open one at a time, unless allowsMultipleExpanded */
export function DisclosureGroup({ size = 'medium', ...props }: DisclosureGroupProps) {
	return (
		<SizeContext.Provider value={size}>
			<AriaDisclosureGroup {...props} className={composeClassName(props.className, size === 'medium' ? 'flex flex-col divide-y divide-bleed/8' : 'flex flex-col')} />
		</SizeContext.Provider>
	);
}

export interface DisclosureProps extends AriaDisclosureProps {
	/** Medium, with room around it, or small, with little space built in. In a group, it takes the group's */
	size?: Size;
}

/** A DisclosureHeader that shows or hides the DisclosurePanel under it */
export function Disclosure({ size, ...props }: DisclosureProps) {
	const groupSize = useContext(SizeContext);
	return (
		<SizeContext.Provider value={size ?? groupSize}>
			<AriaDisclosure {...props} />
		</SizeContext.Provider>
	);
}

export interface DisclosureHeaderProps {
	children: ReactNode;
	/** The heading's level, 3 unless set */
	level?: number;
	/** What turns as it opens: a chevron, or a triangle, as a navigation tree's folder has, for a line among others such
	    as a step in a reply */
	indicator?: 'chevron' | 'triangle';
	/** Quiet is smaller and muted, for a line among others, such as a step in a reply */
	variant?: 'default' | 'quiet';
	/** Classes for the header's button, such as padding to line it up with what's beside it */
	className?: string;
}

/** A heading whose button opens and closes its disclosure, with a chevron or triangle that turns as it does */
export function DisclosureHeader({ children, level, indicator = 'chevron', variant, className }: DisclosureHeaderProps) {
	const size = useContext(SizeContext);
	return (
		<Heading level={level}>
			<Button slot="trigger" className={trigger({ size, variant, className })}>
				{children}
				{indicator === 'triangle' ? <TriangleDown className={triangle} /> : <ChevronDown className={chevron} />}
			</Button>
		</Heading>
	);
}

export interface DisclosurePanelProps extends Omit<AriaDisclosurePanelProps, 'children'> {
	children: ReactNode;
}

/** What a disclosure shows when it's open. A closed panel stays in the page, hidden until found */
export function DisclosurePanel({ children, ...props }: DisclosurePanelProps) {
	const slots = panel({ size: useContext(SizeContext) });
	return (
		<AriaDisclosurePanel {...props} className={composeClassName(props.className, slots.base())}>
			<div className={slots.content()}>{children}</div>
		</AriaDisclosurePanel>
	);
}
