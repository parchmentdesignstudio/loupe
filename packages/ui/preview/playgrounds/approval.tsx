import { useState } from 'react';
import { Approval, Button, Card, Code } from '../../src/index.js';
import { LiveCode } from '../code-block.js';
import { Choice, ControlGroup, Playground, SwitchControl, TextControl, longWords, useRemembered } from '../playground.js';

const invoice = `{\n\t"title": "Overdue invoices",\n\t"filter": { "status": "overdue" },\n\t"columns": ["client", "due", "amount"]\n}`;

const overdueDiff = `{
	"title": "Overdue",
	"filters": {
		"status": "overdue", // [!code --]
		"status": ["overdue", "part-paid"], // [!code ++]
		"minDaysLate": 7 // [!code ++]
	},
	"sort": { "amount": "descending" }
}`;

const batchInvoices = [
	{ client: 'Halden & Co', number: '#1042', amount: '£6,200.00' },
	{ client: 'Northwind Studio', number: '#1048', amount: '£3,450.00' },
	{ client: 'Orla', number: '#1051', amount: '£1,890.00' },
];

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

// What it would write, above the question, so it's answered knowing
export function WithDetails() {
	return (
		<div className="w-full max-w-160">
			<Approval details={<LiveCode title="invoices.json" code={invoice} isCopyable={false} highlight={{ language: 'json' }} />}>Save this view as invoices.json?</Approval>
		</div>
	);
}

// Different shapes an approval can take in a conversation, at chat width
export function Scenarios() {
	return (
		<div className="flex w-full max-w-160 flex-col gap-6">
			<div className="flex flex-col gap-2">
				<p className="text-label text-muted">Question only</p>
				<Approval>Connect to Xero to import bank transactions?</Approval>
			</div>

			<div className="flex flex-col gap-2">
				<p className="text-label text-muted">Long wrapping question</p>
				<Approval approveLabel="Send" denyLabel="Cancel">
					Send 5 reminder emails to Halden & Co and four other overdue clients? They can’t be unsent once queued.
				</Approval>
			</div>

			<div className="flex flex-col gap-2">
				<p className="text-label text-muted">Code diff</p>
				<Approval details={<LiveCode title="views/overdue.json" code={overdueDiff} isCopyable={false} highlight={{ language: 'json', lineNumbers: true }} />}>
					Update the Overdue view?
				</Approval>
			</div>

			<div className="flex flex-col gap-2">
				<p className="text-label text-muted">Email preview</p>
				<Approval
					approveLabel="Send emails"
					denyLabel="Cancel"
					details={
						<Card>
							<dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-control">
								<dt className="text-muted">To</dt>
								<dd className="min-w-0 truncate">accounts@halden.co, pay@northwind.studio +3 others</dd>
								<dt className="text-muted">Subject</dt>
								<dd className="font-medium">A reminder about your invoice</dd>
							</dl>
							<p className="border-t border-bleed/8 pt-2.5 text-control text-muted">
								Hi there — just a quick reminder that your invoice is now overdue. Let us know if you need a fresh copy or have already sent payment.
							</p>
						</Card>
					}
				>
					Send 5 reminder emails? They can’t be unsent.
				</Approval>
			</div>

			<div className="flex flex-col gap-2">
				<p className="text-label text-muted">Batch record summary</p>
				<Approval
					approveLabel="Mark paid"
					details={
						<Card>
							<ul className="flex flex-col divide-y divide-bleed/8 text-control">
								{batchInvoices.map((item) => (
									<li key={item.number} className="flex items-center justify-between gap-4 py-1.5 first:pt-0 last:pb-0">
										<span className="min-w-0 truncate">
											{item.client} <span className="text-muted">{item.number}</span>
										</span>
										<span className="shrink-0 font-mono text-label tabular-nums">{item.amount}</span>
									</li>
								))}
							</ul>
						</Card>
					}
				>
					Mark 3 invoices as paid (£11,540.00)?
				</Approval>
			</div>

			<div className="flex flex-col gap-2">
				<p className="text-label text-muted">Short command</p>
				<Approval
					approveLabel="Run"
					details={<LiveCode code="pnpm db:migrate --prod" isCopyable={false} highlight={{ language: 'bash' }} />}
				>
					Run this migration against production?
				</Approval>
			</div>

			<div className="flex flex-col gap-2">
				<p className="text-label text-muted">Sending an answer</p>
				<Approval isPending details={<LiveCode title="invoices.json" code={invoice} isCopyable={false} highlight={{ language: 'json' }} />}>
					Save this view as invoices.json?
				</Approval>
			</div>
		</div>
	);
}
