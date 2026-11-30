import type { ReactNode } from 'react';
import { useArriving } from './arriving.js';
import { Disclosure, DisclosureHeader, DisclosurePanel } from './Disclosure.js';
import { ScribbleGlyph } from './glyphs.js';
import { Scribble } from './Scribble.js';
import { TextEffect } from './TextEffect.js';
import { tv } from './tv.js';

// What a model thought before it answered, shut under a small heading, as most people want the answer and only some
// want to see how it was reached. Its line starts with a mark, as an Activity's does, so the lines above a reply read as
// one list: a pen writing while the model is still thinking, with a ray over the heading, and the loops it wrote once
// it has. Opened, it's quieter than the reply and set in from a rule that runs down from the mark, as an activity
// group's does, so it never reads as the answer
export const reasoning = tv({
	slots: {
		base: 'transition-[opacity,translate] duration-base ease-standard motion-reduce:transition-none arrive:translate-y-1 arrive:opacity-0',
		header: 'gap-(--reasoning-triangle-gap)',
		// The triangle sits closer to the words than the mark does, so the mark makes up the rest of its own space. The
		// loops fade in as they take the pen's place
		pen: 'me-[calc(var(--reasoning-mark-gap)-var(--reasoning-triangle-gap))]',
		mark: 'me-[calc(var(--reasoning-mark-gap)-var(--reasoning-triangle-gap))] size-4 shrink-0 fill-none stroke-current stroke-[1.5] transition-opacity duration-base motion-reduce:transition-none arrive:opacity-0',
		// The thinking's first line is trimmed to its cap height and its last to its descenders, and the rule is drawn
		// rather than a border, from the top of the first to the foot of the last, so it runs as far as the words do, as
		// an activity group's runs as far as its marks' strokes. Where text-box isn't supported, it runs a few pixels past.
		// It runs down from the middle of the mark above it: half its 16px, less half the rule's 1px. The indent takes
		// the rule's 1px, as a border's would
		content: '*:[text-box-edge:cap_text] [&>:first-child:not(:last-child)]:[text-box-trim:trim-start] [&>:last-child:not(:first-child)]:[text-box-trim:trim-end] [&>:only-child]:[text-box-trim:trim-both] relative ms-[7.5px] flex flex-col gap-(--reasoning-gap) ps-[calc(var(--reasoning-indent)+1px)] pt-(--reasoning-padding-top) font-(family-name:--typeface-body) text-label text-pretty text-muted before:absolute before:start-0 before:top-(--reasoning-padding-top) before:bottom-0 before:border-s before:border-bleed/12',
	},
});

export interface ReasoningProps {
	/** Whether the model is still thinking. The heading says Thinking, with a ray running over it and a pen writing
	    before it */
	isThinking?: boolean;
	/** The heading once it has thought, Thought it through unless set */
	label?: string;
	/** The heading while it's thinking, Thinking unless set */
	thinkingLabel?: string;
	/** Whether it starts open */
	defaultExpanded?: boolean;
	/** The thinking, as paragraphs */
	children: ReactNode;
	className?: string;
}

/** A model's thinking before a reply, shut under a heading that opens it */
export function Reasoning({ isThinking = false, label = 'Thought it through', thinkingLabel = 'Thinking', defaultExpanded, children, className }: ReasoningProps) {
	const { base, header, pen, mark, content } = reasoning();
	const arriving = useArriving<HTMLDivElement>();
	return (
		<Disclosure {...arriving} size="small" defaultExpanded={defaultExpanded} className={base({ className })}>
			<DisclosureHeader indicator="triangle" variant="quiet" className={header()}>
				{isThinking ? <Scribble className={pen()} /> : <ScribbleGlyph className={mark()} />}
				{isThinking ? <TextEffect variant="ray" loop>{thinkingLabel}</TextEffect> : label}
			</DisclosureHeader>
			<DisclosurePanel>
				<div className={content()}>{children}</div>
			</DisclosurePanel>
		</Disclosure>
	);
}
