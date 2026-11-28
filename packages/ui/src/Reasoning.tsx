import type { ReactNode } from 'react';
import { Disclosure, DisclosureHeader, DisclosurePanel } from './Disclosure.js';
import { TextEffect } from './TextEffect.js';
import { tv } from './tv.js';

// What a model thought before it answered, shut under a small heading, as most people want the answer and only some
// want to see how it was reached. Opened, it's quieter than the reply and set in from it by a rule, so it never reads
// as the answer. While the model is still thinking, a ray runs over the heading
export const reasoning = tv({
	slots: {
		base: 'transition-[opacity,translate] duration-300 ease-standard motion-reduce:transition-none starting:translate-y-1 starting:opacity-0',
		header: 'text-label text-muted',
		content: 'flex flex-col gap-(--reasoning-gap) border-s border-bleed/12 ps-(--reasoning-indent) pt-(--reasoning-padding-top) font-(family-name:--typeface-body) text-label text-pretty text-muted',
	},
});

export interface ReasoningProps {
	/** Whether the model is still thinking. The heading says Thinking, with a ray running over it */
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
	const { base, header, content } = reasoning();
	return (
		<Disclosure size="small" defaultExpanded={defaultExpanded} className={base({ className })}>
			<DisclosureHeader className={header()}>{isThinking ? <TextEffect variant="ray" loop>{thinkingLabel}</TextEffect> : label}</DisclosureHeader>
			<DisclosurePanel>
				<div className={content()}>{children}</div>
			</DisclosurePanel>
		</Disclosure>
	);
}
