import type { ReactNode } from 'react';
import { Disclosure, DisclosureHeader, DisclosurePanel } from './Disclosure.js';
import { Check, Cross } from './glyphs.js';
import { tv } from './tv.js';

// A run of Activity lines, such as three lookups and a drawing, which would push the answer down. While they're under
// way they're all in view, so it's clear what's happening. Once they're done they fold into one line saying what came
// of them, which opens to the lines, set in from a rule as Reasoning is. The line is marked as an Activity is, so a
// failed run still reads as one
export const activityGroup = tv({
	slots: {
		base: 'transition-[opacity,translate] duration-300 ease-standard motion-reduce:transition-none starting:translate-y-1 starting:opacity-0',
		list: 'flex flex-col gap-(--activity-group-gap)',
		header: 'gap-(--activity-gap) text-label text-muted',
		mark: 'size-4 shrink-0 fill-none stroke-current stroke-[1.5] transition-opacity duration-base motion-reduce:transition-none starting:opacity-0',
		label: 'min-w-0 truncate',
		panel: 'flex flex-col gap-(--activity-group-gap) border-s border-bleed/12 ps-(--activity-group-indent) pt-(--activity-group-padding-top)',
	},
	variants: {
		state: {
			working: {},
			done: {},
			failed: { mark: 'text-danger' },
			stopped: {},
		},
	},
});

export interface ActivityGroupProps {
	/** Where the run has got to, as for an Activity. While it's working the lines are in view. After, they fold away */
	state?: 'working' | 'done' | 'failed' | 'stopped';
	/** The folded line, saying what came of the run, such as Read 2 guides and drew a view. Say when a step failed or was
	    stopped, as the mark alone doesn't */
	label: string;
	/** Whether the folded run starts open */
	defaultExpanded?: boolean;
	/** The Activity lines, two or more */
	children: ReactNode;
	className?: string;
}

/** Activity lines that fold into one once they're done */
export function ActivityGroup({ state = 'done', label, defaultExpanded, children, className }: ActivityGroupProps) {
	const { base, list, header, mark, label: words, panel } = activityGroup({ state });
	if (state === 'working') return <div className={list({ className: base({ className }) })}>{children}</div>;
	return (
		<Disclosure size="small" defaultExpanded={defaultExpanded} className={base({ className })}>
			<DisclosureHeader className={header()}>
				{state === 'done' ? <Check className={mark()} /> : <Cross className={mark()} />}
				<span className={words()}>{label}</span>
			</DisclosureHeader>
			<DisclosurePanel>
				<div className={panel()}>{children}</div>
			</DisclosurePanel>
		</Disclosure>
	);
}
