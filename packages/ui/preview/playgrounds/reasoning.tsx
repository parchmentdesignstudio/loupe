import { Reasoning } from '../../src/index.js';
import { ControlGroup, Playground, SwitchControl, TextControl, useRemembered } from '../playground.js';

const thoughts = ['Five invoices is few enough to show whole, so a table rather than a list with a count.', 'The status wants a colour and a word, as red alone won’t say how late each one is.'];

export function ReasoningPlayground() {
	const [isThinking, setThinking] = useRemembered('isThinking', false);
	const [isOpen, setOpen] = useRemembered('isOpen', true);
	const [label, setLabel] = useRemembered('label', 'Thought it through');
	return (
		<Playground
			box="flex-col items-start"
			controls={
				<>
					<ControlGroup label="Content">
						<TextControl label="Heading" value={label} onChange={setLabel} />
					</ControlGroup>
					<ControlGroup label="State">
						<SwitchControl label="Thinking" value={isThinking} onChange={setThinking} />
						<SwitchControl label="Starts open" value={isOpen} onChange={setOpen} />
					</ControlGroup>
				</>
			}
		>
			<div className="w-full max-w-sm">
				<Reasoning key={String(isOpen)} isThinking={isThinking} label={label} defaultExpanded={isOpen}>
					{thoughts.map((thought) => (
						<p key={thought}>{thought}</p>
					))}
				</Reasoning>
			</div>
		</Playground>
	);
}
