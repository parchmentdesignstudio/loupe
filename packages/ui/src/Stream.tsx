import { useEffect, useRef, useState } from 'react';
import { reducesMotion } from './media.js';
import { tv } from './tv.js';

// Text that streams in, such as a reply from a model, shown at a steady pace however unevenly it arrives. Only whole
// words show, as a word still arriving can grow past the end of its line and wrap, and each fades in where it'll stay,
// so nothing already shown moves. It wraps plainly rather than prettily, as pretty wrapping moves earlier line breaks
// as words are added. A blank line starts a new paragraph. Inside something arriving, such as a message, the words
// arrive with it rather than one by one

// The fewest characters a millisecond it shows, and how long it takes to catch up with what's arrived
const RATE = 0.12;
const CATCH_UP = 300;

export const stream = tv({
	slots: {
		root: 'flex flex-col gap-(--stream-gap,--spacing(3)) text-wrap',
		words: 'transition-opacity duration-slow ease-standard arrive:opacity-0 motion-reduce:transition-none',
	},
});
const slots = stream();

/** The start of streaming text that won't change once it's shown: up to its last whole word */
export const settle = (text: string) => text.slice(0, text.search(/\s\S*$/) + 1);

/**
 * How much of a streaming text to show, which grows at a steady pace towards what's arrived, faster the further behind it
 * falls, and catches up all at once with reduced motion. Once it stops streaming, the rest shows, its last word too.
 * Text there from the start that isn't streaming shows in place
 */
export function useStream(text: string, isStreaming: boolean) {
	const [shown, setShown] = useState(isStreaming ? '' : text);
	const position = useRef(shown.length);

	useEffect(() => {
		const target = isStreaming ? settle(text) : text;
		// Something else entirely, such as a new reply in the same place, starts over
		if (!target.startsWith(shown.slice(0, Math.min(shown.length, target.length)))) position.current = 0;
		if (position.current >= target.length) {
			position.current = target.length;
			setShown(target);
			return;
		}
		let last = 0;
		let frame = requestAnimationFrame(function step(now) {
			const elapsed = last ? Math.min(now - last, 100) : 16;
			last = now;
			const behind = target.length - position.current;
			position.current = reducesMotion() ? target.length : Math.min(target.length, position.current + Math.max(RATE, behind / CATCH_UP) * elapsed);
			setShown(position.current >= target.length ? target : settle(target.slice(0, Math.floor(position.current))));
			if (position.current < target.length) frame = requestAnimationFrame(step);
		});
		return () => cancelAnimationFrame(frame);
		// shown is read only to tell a new text from one that's grown
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [text, isStreaming]);

	return shown;
}

export interface StreamProps {
	/** Everything that's arrived so far. Give it more as it comes */
	children: string;
	/** Whether more is still to come. Until it's false, a word that might not be whole yet waits */
	isStreaming?: boolean;
	className?: string;
}

/** Text that streams in, such as a reply, a whole word at a time at a steady pace, each fading in */
export function Stream({ children, isStreaming = false, className }: StreamProps) {
	const shown = useStream(children, isStreaming);
	// Where each update's words start, so each is its own span, added once and kept as more arrive
	const [chunks, setChunks] = useState({ starts: [] as number[], end: 0 });
	let { starts } = chunks;
	if (shown.length !== chunks.end) {
		starts = shown.length > chunks.end ? [...starts, chunks.end] : starts.filter((start) => start < shown.length);
		setChunks({ starts, end: shown.length });
	}

	const paragraphs = [...shown.matchAll(/\S(?:[\s\S]*?\S)?(?=\s*\n\s*\n|\s*$)/g)].map((match) => ({ from: match.index, to: match.index + match[0].length }));
	return (
		<div className={slots.root({ className })} aria-busy={isStreaming || shown.length < children.length || undefined}>
			{paragraphs.map(({ from, to }) => (
				<p key={from}>
					{[from, ...starts.filter((start) => start > from && start < to)].map((start, index, list) => (
						<span key={start} className={slots.words()}>
							{shown.slice(start, list[index + 1] ?? to)}
						</span>
					))}
				</p>
			))}
		</div>
	);
}
