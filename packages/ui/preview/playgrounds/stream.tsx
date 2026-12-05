import { useEffect, useState } from 'react';
import { Button, Stream } from '../../src/index.js';
import { Choice, ControlGroup, Playground, pick, useRemembered } from '../playground.js';

const sizes = { label: 'text-label', body: 'text-body', title: 'text-title' } as const;
type Size = keyof typeof sizes;

const reply = 'A leek and potato soup is the quickest, about 40 minutes start to finish.\n\nSoften the leeks in butter first, slowly, so they turn sweet rather than brown. Then the potatoes, the stock, and a bay leaf if there’s one to hand.';

// Sent as a model sends a reply, in uneven bursts that break words, so the steady pace shows against it
function Reply({ className }: { className: string }) {
	const [sent, setSent] = useState(0);
	useEffect(() => {
		let timer: ReturnType<typeof setTimeout>;
		const send = (from: number) => {
			const to = Math.min(reply.length, from + 2 + Math.floor(Math.random() * 14));
			setSent(to);
			if (to < reply.length) timer = setTimeout(() => send(to), Math.random() < 0.15 ? 150 + Math.random() * 250 : 10 + Math.random() * 50);
		};
		timer = setTimeout(() => send(0), 300);
		return () => clearTimeout(timer);
	}, []);
	return (
		<Stream isStreaming={sent < reply.length} className={className}>
			{reply.slice(0, sent)}
		</Stream>
	);
}

export function StreamPlayground() {
	const [size, setSize] = useRemembered<Size>('size', 'body', Object.keys(sizes) as Size[]);
	const [run, setRun] = useState(0);
	return (
		<Playground
			onRandom={() => {
				setSize(pick(Object.keys(sizes) as Size[]));
				setRun((at) => at + 1);
			}}
			box="flex-col items-start gap-4"
			controls={
				<ControlGroup label="Appearance">
					<Choice label="Size" options={Object.keys(sizes) as Size[]} value={size} onChange={setSize} />
				</ControlGroup>
			}
		>
			<Reply key={run} className={`max-w-md text-ink ${sizes[size]}`} />
			<Button variant="secondary" size="small" onPress={() => setRun((at) => at + 1)}>
				Stream again
			</Button>
		</Playground>
	);
}
