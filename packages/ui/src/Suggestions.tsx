import { createContext, type ReactNode, useContext } from 'react';
import type { PressEvent } from 'react-aria-components/Button';
import { Group } from 'react-aria-components/Group';
import { Button } from './Button.js';
import { ArrowTurnDownRight, ChevronRight } from './glyphs.js';
import { TextEffect } from './TextEffect.js';
import { tv } from './tv.js';

// Starters are what to ask first, each a raised row across the column, there to be noticed. Quiet starters are plain
// rows, for a list under a greeting, where each one's icon does the noticing. Follow-ups come after a reply, so they're
// ghost rows, quieter than the reply above them. Each starts with an arrow turning in from above, in the accent, which
// hangs it off that reply, so it reads as where to go from there and not as more of the reply. Either way they fade in
// one after another, 40ms apart, through @starting-style (arrive:) with a per-property transition-delay on opacity alone
// so hover fills and shadows never lag and a settled conversation marked data-arriving shows them in place
export const suggestions = tv({
	base: 'flex flex-col *:motion-safe:arrive:opacity-0 *:nth-2:[transition-delay:0ms,0ms,40ms] *:nth-3:[transition-delay:0ms,0ms,80ms] *:nth-4:[transition-delay:0ms,0ms,120ms] *:nth-5:[transition-delay:0ms,0ms,160ms]',
	variants: {
		variant: {
			starter: 'gap-(--suggestions-gap)',
			quiet: 'gap-0.5',
			'follow-up': 'gap-0.5',
		},
	},
});

// The row fills the column, its text at the start. A starter ends in an arrow, faint, which nudges along on hover. A
// follow-up has none: at the far end of a plain row it sat apart from its question, and the arrow before it already says
// it's there to press
const row = {
	// A button's own padding, so a starter is the height of the buttons around it
	starter: 'group/suggestion w-full text-start [&>span]:w-full',
	// Ghost rows drawn in their own padding, which is given back, so the icons line up with the text above
	quiet: 'group/suggestion -mx-(--button-padding-x) w-[calc(100%+var(--button-padding-x)*2)] text-start [&>span]:w-full',
	'follow-up': 'group/suggestion w-full [--button-ghost-text:var(--color-muted)] text-start data-hovered:text-ink [&>span]:w-full',
};
const mark = 'size-4 shrink-0 fill-(--suggestions-follow-up-mark,var(--color-accent)) rtl:-scale-x-100';
const arrow = 'ms-auto opacity-50 transition-[translate] duration-fast ease-standard group-data-hovered/suggestion:translate-x-0.5 motion-reduce:transition-none rtl:-scale-x-100 rtl:group-data-hovered/suggestion:-translate-x-0.5';

type Variant = 'starter' | 'quiet' | 'follow-up';
const VariantContext = createContext<Variant>('starter');

export interface SuggestionsProps {
	/** Names the group for a screen reader, such as Suggested questions */
	'aria-label': string;
	/** Starter rows are raised, for what to ask first. Quiet ones are plain rows with icons, for a list under a greeting.
	    Follow-ups are plain and muted, for after a reply, each hung off it by an arrow */
	variant?: Variant;
	children: ReactNode;
	className?: string;
}

/** Questions to ask, each a Suggestion to press: what to start with, or what to follow a reply with */
export function Suggestions({ variant = 'starter', children, className, ...props }: SuggestionsProps) {
	return (
		<VariantContext.Provider value={variant}>
			<Group aria-label={props['aria-label']} className={suggestions({ variant, className })}>
				{children}
			</Group>
		</VariantContext.Provider>
	);
}

export interface SuggestionProps {
	/** The question. When it changes, a ray crosses it */
	children: string;
	/** Before the question, such as an Icon in a colour of its own, to tell the questions apart at a glance. A follow-up
	    has an arrow there unless this is set */
	icon?: ReactNode;
	onPress?: (event: PressEvent) => void;
	isDisabled?: boolean;
	className?: string;
}

/** A question in Suggestions, which asks it when pressed */
export function Suggestion({ children, icon, onPress, isDisabled, className }: SuggestionProps) {
	const variant = useContext(VariantContext);
	const isFollowUp = variant === 'follow-up';
	return (
		<Button
			variant={variant === 'starter' ? 'secondary' : 'ghost'}
			align="start"
			onPress={onPress}
			isDisabled={isDisabled}
			start={icon ?? (isFollowUp ? <ArrowTurnDownRight className={mark} /> : undefined)}
			end={isFollowUp ? undefined : <ChevronRight className={`size-4 shrink-0 fill-none stroke-current stroke-[1.5] ${arrow}`} />}
			className={`${row[variant]} ${className ?? ''}`}
		>
			<TextEffect variant="ray" className="px-[round(1em*4/13,1px)]">
				{children}
			</TextEffect>
		</Button>
	);
}
