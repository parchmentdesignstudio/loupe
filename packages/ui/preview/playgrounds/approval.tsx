import { useState } from 'react';
import { Approval, Button, Code } from '../../src/index.js';
import { Choice, ControlGroup, Playground, SwitchControl, TextControl, longWords, useRemembered } from '../playground.js';

const invoice = `{\n\t"title": "Overdue invoices",\n\t"filter": { "status": "overdue" },\n\t"columns": ["client", "due", "amount"]\n}`;

const stages = ['asking', 'pending', 'approved', 'denied', 'ended'] as const;

export function ApprovalPlayground() {
	const [stage, setStage] = useRemembered('stage', 'asking', stages);
	const [prompt, setPrompt] = useRemembered('prompt', 'Save this view as invoices.json?');
	const [isLong, setLong] = useRemembered('isLong', false);
	const [hasDetails, setDetails] = useRemembered('hasDetails', false);
	return (
		<Playground
			box="flex-col items-start"
			controls={
				<>
					<ControlGroup label="Content">
						<TextControl label="Question" value={prompt} onChange={setPrompt} />
						<SwitchControl label="Long question" value={isLong} onChange={setLong} />
						<SwitchControl label="Details" value={hasDetails} onChange={setDetails} />
					</ControlGroup>
					<ControlGroup label="State">
						<Choice label="Stage" options={stages} value={stage} onChange={setStage} />
					</ControlGroup>
				</>
			}
		>
			<div className="w-full max-w-sm">
				<Approval isPending={stage === 'pending'} outcome={stage === 'approved' || stage === 'denied' || stage === 'ended' ? stage : undefined} onApprove={() => setStage('approved')} onDeny={() => setStage('denied')} details={hasDetails ? <Code title="invoices.json" code={invoice} isCopyable={false} /> : undefined}>
					{isLong ? `${longWords}?` : prompt}
				</Approval>
			</div>
		</Playground>
	);
}

// As it goes in a chat: the answer is sent, and a moment later it's settled
export function Answering() {
	const [stage, setStage] = useState<'asking' | 'pending' | 'approved' | 'denied'>('asking');
	const answer = (outcome: 'approved' | 'denied') => {
		setStage('pending');
		setTimeout(() => setStage(outcome), 1200);
	};
	return (
		<div className="flex w-full max-w-sm flex-col items-start gap-4">
			<div className="w-full">
				<Approval isPending={stage === 'pending'} outcome={stage === 'approved' || stage === 'denied' ? stage : undefined} onApprove={() => answer('approved')} onDeny={() => answer('denied')}>
					Save this view as invoices.json?
				</Approval>
			</div>
			{(stage === 'approved' || stage === 'denied') && (
				<Button variant="secondary" size="small" onPress={() => setStage('asking')}>
					Ask again
				</Button>
			)}
		</div>
	);
}

// What it would write, under the question, so it's answered knowing
export function WithDetails() {
	return (
		<div className="w-full max-w-sm">
			<Approval details={<Code title="invoices.json" code={invoice} isCopyable={false} />}>Save this view as invoices.json?</Approval>
		</div>
	);
}
