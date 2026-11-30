import type { ReactNode } from 'react';
import { useArriving } from './arriving.js';
import { button } from './Button.js';
import { tv } from './tv.js';

// What a person sends sits in a bubble at the end of the row, no wider than most of it, so a long one still reads as
// theirs. It's a tint of the ink on whatever it's on, so it's that surface a step on, rather than a colour of its own.
// It grows up from its corner as it arrives. A brand can give it a button's face instead, raised as a secondary button is
// or filled as a primary or quiet one. Every style has a button's corners, so a conversation shares the controls' look. A reply is the page's own text, a column of paragraphs, lists or anything
// else, which fades up a beat after. Each arrives once, by @starting-style, so nothing replays as the conversation grows.
// What's in a conversation as it opens, such as its history, is shown in place
export const message = tv({
	base: 'motion-reduce:transition-none',
	variants: {
		from: {
			user: 'max-w-[87.5%] origin-bottom-right self-end ps-(--message-padding-x) pe-(--message-padding-x) pt-(--message-padding-top) pb-(--message-padding-bottom) font-(family-name:--typeface-body) text-body text-pretty whitespace-pre-line transition-[opacity,translate,scale] duration-base ease-spring rtl:origin-bottom-left arrive:translate-y-2 arrive:scale-[0.9625] arrive:opacity-0',
			assistant: 'flex flex-col gap-3 font-(family-name:--typeface-body) text-body text-pretty text-ink transition-[opacity,translate] delay-75 duration-base ease-standard arrive:translate-y-1 arrive:opacity-0',
		},
		variant: {
			tint: '',
			secondary: '',
			primary: '',
			quiet: '',
		},
	},
	compoundVariants: [{ from: 'user', variant: 'tint', class: 'rounded-(--message-radius) bg-(--message-fill,color-mix(in_oklab,var(--color-bleed)_8%,transparent)) text-ink' }],
});

export const messageList = tv({ base: 'flex flex-col gap-(--message-list-gap)' });

export interface MessageProps {
	/** Who it's from. A person's message sits in a bubble at the end of the row, a reply is plain text across it */
	from: 'user' | 'assistant';
	/** A person's bubble: a tint of the ink, unless set to a button's face. Secondary is raised, primary and quiet are
	    filled in the brand's colours, marigold and slate in Loupe's own. A reply is plain text whatever it's set to */
	variant?: 'tint' | 'secondary' | 'primary' | 'quiet';
	children: ReactNode;
	className?: string;
}

/** One message in a conversation, from a person or the reply to them */
export function Message({ from, variant = 'tint', children, className }: MessageProps) {
	const own = message({ from, variant, className });
	// The button's face, laid out as the bubble, with its text at the body's weight. The bubble's padding is its start and
	// end, which come after a button's sides in the stylesheet, as its top and bottom do
	const classes = from === 'user' && variant !== 'tint' ? button({ variant, layout: 'face', className: `block [--button-font-weight:var(--weight-regular)] ${own}` }) : own;
	const arriving = useArriving<HTMLDivElement>();
	return (
		<div {...arriving} className={classes}>
			{children}
		</div>
	);
}

export interface MessageListProps {
	/** Names the conversation for a screen reader */
	'aria-label'?: string;
	children: ReactNode;
	className?: string;
}

/**
 * The messages, oldest first. It's a log, so a screen reader reads out each one as it arrives, without moving to it
 */
export function MessageList({ children, className, ...props }: MessageListProps) {
	// Marked as arriving for its first frames, so the messages it opens with are shown in place
	const arriving = useArriving<HTMLDivElement>();
	return (
		<div {...arriving} role="log" aria-label={props['aria-label']} className={messageList({ className })}>
			{children}
		</div>
	);
}
