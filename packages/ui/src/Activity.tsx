import { useArriving } from './arriving.js';
import { Check, Cross } from './glyphs.js';
import { Scribble } from './Scribble.js';
import { TextEffect } from './TextEffect.js';
import { tv } from './tv.js';

// A line in a reply for something an assistant did besides write, such as reading a guide or drawing a view. It's
// smaller and quieter than the reply's words, as it's how the answer was reached rather than the answer. While it's
// under way a pen writes beside it and a ray runs over its words. Once it's done, the pen gives way to a tick, and to a
// cross when it failed or was stopped. Only a failure takes the danger colour, so one that was turned down or stopped
// on purpose doesn't read as an error. It rises into place as it arrives, as a reply does, and its tick fades in
export const activity = tv({
	slots: {
		base: 'flex min-w-0 items-center gap-(--activity-gap) font-(family-name:--typeface-body) text-label text-muted transition-[opacity,translate] duration-base ease-standard motion-reduce:transition-none arrive:translate-y-1 arrive:opacity-0',
		mark: 'size-4 shrink-0 fill-none stroke-current stroke-[1.5] transition-opacity duration-base motion-reduce:transition-none arrive:opacity-0',
		label: 'min-w-0 truncate',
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

export interface ActivityProps {
	/** Where it's got to. working while it's under way, done once it has, failed when it went wrong, and stopped when it
	    was turned down or cancelled before it ran */
	state?: 'working' | 'done' | 'failed' | 'stopped';
	/** What it's doing, or did, in a few words on one line, such as Reading the forms guide. For failed or stopped, say
	    so in the words too, as the cross alone doesn't */
	children: string;
	className?: string;
}

/** One thing an assistant did on the way to a reply, such as a tool it called, as a line saying what and how it went */
export function Activity({ state = 'done', children, className }: ActivityProps) {
	const { base, mark, label } = activity({ state });
	// So its tick shows as it arrives, rather than fading in after, and fades in only when it takes the pen's place
	const arriving = useArriving<HTMLParagraphElement>();
	return (
		<p {...arriving} className={base({ className })} data-state={state}>
			{state === 'working' ? <Scribble /> : state === 'done' ? <Check className={mark()} /> : <Cross className={mark()} />}
			{state === 'working' ? (
				<TextEffect variant="ray" loop className={label()}>
					{children}
				</TextEffect>
			) : (
				<span className={label()}>{children}</span>
			)}
		</p>
	);
}
