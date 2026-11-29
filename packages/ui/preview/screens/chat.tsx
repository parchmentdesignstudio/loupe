import { type ReactNode, useEffect, useRef, useState, useSyncExternalStore } from 'react';
import type { IconName } from '@parchment/icons';
import { Icon } from '@parchment/icons/react';
import {
	Activity,
	ActivityGroup,
	Approval,
	Button,
	Code,
	Composer,
	Link,
	ListBoxItem,
	Message,
	MessageList,
	Navigation,
	NavigationTree,
	NavigationTreeItem,
	NavigationTreeItemContent,
	Reasoning,
	Select,
	Source,
	Sources,
	Suggestion,
	Suggestions,
} from '../../src/index.js';
import { ParchmentLogo } from '../logo.js';

// An assistant in a bookkeeping app, to see every part a chat uses in place, together. Each conversation in the
// sidebar is a sequence written out step by step, from the question to how it ended: an answer, an approval, one
// turned down, a step that failed and a run that was stopped. Step through one, jump to a step, or play it to watch
// each part arrive as it would. Nothing is sent anywhere

interface Sequence {
	id: string;
	name: string;
	icon: IconName;
	/** What each step shows, named for the bar's picker */
	steps: string[];
	/** The conversation as it is at a step. Its parts keep their places from one step to the next, so a step forward
	    adds what's new and changes what's moved on, as a live chat would */
	render: (at: number, next: () => void) => ReactNode;
	/** The questions offered after its last reply */
	followUps?: string[];
}

// Olive is too dark to show on a dark row, so in the dark it's mixed halfway to the light olive
const olive = 'light-dark(var(--color-olive-47), color-mix(in oklch, var(--color-olive-47), var(--color-olive-91)))';
const starters: { question: string; icon: IconName; colour: string }[] = [
	{ question: 'Which invoices are overdue?', icon: 'clock', colour: 'var(--color-marigold-83)' },
	{ question: 'How did we do last quarter?', icon: 'chart-bar', colour: 'var(--color-apricot-73)' },
	{ question: 'Draft a reminder for a late client', icon: 'envelope', colour: olive },
];

const overdueView = `{
  "title": "Overdue",
  "filters": { "status": "overdue" },
  "columns": ["client", "due", "amount"],
  "sort": { "amount": "descending" }
}`;

const reminders = `To: accounts@halden.co, pay@northwind.studio, finance@orla.ie,
    billing@kestrel.works, hello@marrow.cafe
Subject: A reminder about your invoice`;

const sequences: Sequence[] = [
	{
		id: 'overdue',
		name: 'Overdue invoices',
		icon: 'clock',
		steps: ['New chat', 'Asked', 'Thinking', 'Working', 'Answered', 'Asked again', 'Answered again'],
		followUps: ['Email reminders to all five', 'Which client is latest most often?', 'Save this as a view'],
		render: (at) =>
			at >= 1 && (
				<>
					<Message from="user">Which invoices are overdue?</Message>
					{at >= 2 && (
						<Message from="assistant">
							<Reasoning isThinking={at === 2}>
								<p>Overdue means past its due date and unpaid, so part-paid ones count too.</p>
								<p>The collections guide says to list them by how late they are, with the amount, so the worst comes first.</p>
							</Reasoning>
							{at >= 3 && (
								<ActivityGroup state={at === 3 ? 'working' : 'done'} label="Read a guide and found 5 invoices">
									<Activity>Read the collections guide</Activity>
									<Activity state={at === 3 ? 'working' : 'done'}>{at === 3 ? 'Finding overdue invoices' : 'Found 5 overdue invoices'}</Activity>
								</ActivityGroup>
							)}
							{at >= 4 && (
								<>
									<p>Five invoices are overdue, £14,380 in all. Halden & Co’s is the latest, at 46 days, and the largest, at £6,200.</p>
									<p>Northwind Studio and Orla are each about three weeks late. The last two are under a week, so a reminder may be enough.</p>
									<Sources>
										<Source href="#/screens/chat/overdue">Collections guide</Source>
										<Source href="#/screens/chat/overdue">Invoices</Source>
										<Source href="https://www.gov.uk/late-commercial-payments-interest-debt-recovery">Late payment rules</Source>
										<Source href="#/screens/chat/overdue">Halden & Co</Source>
										<Source href="#/screens/chat/overdue">Northwind Studio</Source>
									</Sources>
								</>
							)}
						</Message>
					)}
					{at >= 5 && <Message from="user">Which of them has been late before?</Message>}
					{at >= 6 && (
						<Message from="assistant">
							<Activity>Read 2 years of payments</Activity>
							<p>Halden & Co has paid late four times in two years, each time by more than a month. The others have always paid within a week of a reminder.</p>
						</Message>
					)}
				</>
			),
	},
	{
		id: 'save-view',
		name: 'Save a view',
		icon: 'list-bullet-rectangle-portrait',
		steps: ['Asked', 'Working', 'Asking', 'Sending', 'Approved', 'Answered'],
		followUps: ['Pin it to the sidebar', 'Share it with Sam'],
		render: (at, next) => (
			<>
				<Message from="user">Save the overdue invoices as a view</Message>
				{at >= 1 && (
					<Message from="assistant">
						<Activity state={at === 1 ? 'working' : 'done'}>{at === 1 ? 'Drawing the view' : 'Drew the view'}</Activity>
						{at >= 2 && (
							<Approval
								details={<Code title="overdue.json" code={overdueView} isCopyable={false} />}
								isPending={at === 3}
								outcome={at >= 4 ? 'approved' : undefined}
								outcomeLabel="Saved the view"
								onApprove={next}
								onDeny={next}
							>
								Save this as a view called Overdue?
							</Approval>
						)}
						{at >= 5 && <p>It’s saved under Views as Overdue, sorted by amount. It updates as invoices are paid, so it only ever shows what’s still owed.</p>}
					</Message>
				)}
			</>
		),
	},
	{
		id: 'reminders',
		name: 'Send reminders',
		icon: 'envelope',
		steps: ['Asked', 'Asking', 'Denied', 'Answered'],
		followUps: ['Draft them instead', 'Send one to Halden & Co only'],
		render: (at, next) => (
			<>
				<Message from="user">Email reminders to all five</Message>
				{at >= 1 && (
					<Message from="assistant">
						<Approval details={<Code title="5 emails" code={reminders} isCopyable={false} />} outcome={at >= 2 ? 'denied' : undefined} outcomeLabel="You chose not to send them" onApprove={next} onDeny={next}>
							Send 5 reminder emails? They can’t be unsent.
						</Approval>
						{at >= 3 && <p>Nothing’s been sent. I can draft them for you to look over first, or send to just one client.</p>}
					</Message>
				)}
			</>
		),
	},
	{
		id: 'failed',
		name: 'Chase a client',
		icon: 'exclamationmark-circle',
		steps: ['Asked', 'Working', 'Failed', 'Answered'],
		followUps: ['Add a contact for Halden & Co', 'Draft the email anyway'],
		render: (at) => (
			<>
				<Message from="user">Chase Halden & Co for their invoice</Message>
				{at >= 1 && (
					<Message from="assistant">
						<ActivityGroup state={at === 1 ? 'working' : 'failed'} label="Couldn’t find a contact for Halden & Co" defaultExpanded>
							<Activity>Read Halden & Co’s invoices</Activity>
							<Activity state={at === 1 ? 'working' : 'failed'}>{at === 1 ? 'Looking up their accounts contact' : 'Couldn’t find their accounts contact'}</Activity>
						</ActivityGroup>
						{at >= 3 && <p>Halden & Co has no one marked as their accounts contact, so I don’t know who to write to. Add one to their client page and I’ll draft the email.</p>}
					</Message>
				)}
			</>
		),
	},
	{
		id: 'stopped',
		name: 'Last quarter',
		icon: 'chart-bar',
		steps: ['Asked', 'Working', 'Stopped'],
		followUps: ['Just the totals, please', 'Compare it with the quarter before'],
		render: (at) => (
			<>
				<Message from="user">How did we do last quarter?</Message>
				{at >= 1 && (
					<Message from="assistant">
						<ActivityGroup state={at === 1 ? 'working' : 'stopped'} label="Read the quarter’s invoices, then stopped drawing the chart">
							<Activity>Read the quarter’s invoices</Activity>
							<Activity state={at === 1 ? 'working' : 'stopped'}>{at === 1 ? 'Drawing a chart of income' : 'Stopped drawing the chart'}</Activity>
						</ActivityGroup>
					</Message>
				)}
			</>
		),
	},
];

// Which conversation, from the address, such as screens/chat/save-view
const followHash = (onChange: () => void) => {
	window.addEventListener('hashchange', onChange);
	return () => window.removeEventListener('hashchange', onChange);
};
const useSequence = () => {
	const id = useSyncExternalStore(followHash, () => location.hash.split('/')[3] ?? '');
	return sequences.find((sequence) => sequence.id === id) ?? sequences[0];
};

// Long enough to read a step before the next arrives
const PACE = 1600;

function Sidebar({ current }: { current: Sequence }) {
	return (
		<Navigation aria-label="Conversations" hasDivider={false} className="bg-ground [--navigation-width:--spacing(64)]">
			<div className="-mt-2 flex items-center px-1">
				<Link href="#/screens" aria-label="Back to loupe’s screens" variant="plain" className="flex size-8 items-center justify-center [--link-radius:var(--radius-lg)] hover:bg-bleed/4">
					<Icon name="house" />
				</Link>
			</div>
			<Button variant="secondary" start={<Icon name="plus" />} onPress={() => (location.hash = '#/screens/chat/overdue')} align="start">
				New chat
			</Button>
			{/* In a folder, as the tree marks the current page only inside one */}
			<NavigationTree aria-label="Conversations" selectedRoute={`#/screens/chat/${current.id}`} defaultExpandedKeys={['chats']}>
				<NavigationTreeItem id="chats" textValue="Chats">
					<NavigationTreeItemContent>
						<span className="flex items-center gap-2.5">
							<Icon name="bubble-left" className="text-muted" />
							Chats
						</span>
					</NavigationTreeItemContent>
					{sequences.map((sequence) => (
						<NavigationTreeItem key={sequence.id} id={sequence.id} href={`#/screens/chat/${sequence.id}`} textValue={sequence.name}>
							<NavigationTreeItemContent>{sequence.name}</NavigationTreeItemContent>
						</NavigationTreeItem>
					))}
				</NavigationTreeItem>
			</NavigationTree>
		</Navigation>
	);
}

/** Back, the step by name to jump to, next, and Play, which steps on by itself from the start or where it's got to */
function Stepper({ sequence, at, onStep, isPlaying, onPlay }: { sequence: Sequence; at: number; onStep: (at: number) => void; isPlaying: boolean; onPlay: () => void }) {
	const last = sequence.steps.length - 1;
	return (
		<div className="ms-auto flex items-center gap-1">
			{/* Each goes round from the end to the start, so it always answers a press */}
			<Button variant="ghost" size="small" aria-label="Previous step" onPress={() => onStep(at === 0 ? last : at - 1)}>
				<Icon name="chevron-left" />
			</Button>
			<Select aria-label="Step" size="small" selectedKey={String(at)} onSelectionChange={(key) => onStep(Number(key))} className="w-44">
				{sequence.steps.map((name, index) => (
					<ListBoxItem key={index} id={String(index)} textValue={name}>
						{`${index + 1}. ${name}`}
					</ListBoxItem>
				))}
			</Select>
			<Button variant="ghost" size="small" aria-label="Next step" onPress={() => onStep(at === last ? 0 : at + 1)}>
				<Icon name="chevron-right" />
			</Button>
			<Button variant="secondary" size="small" start={isPlaying ? undefined : <Icon name="play" />} onPress={onPlay} className="ms-1 min-w-18">
				{isPlaying ? 'Pause' : 'Play'}
			</Button>
		</div>
	);
}

export function ChatScreen() {
	const sequence = useSequence();
	const [state, setState] = useState({ id: sequence.id, at: sequence.steps.length - 1, isPlaying: false });
	// A new conversation opens at its last step, settled, as one picked from a sidebar would
	if (state.id !== sequence.id) setState({ id: sequence.id, at: sequence.steps.length - 1, isPlaying: false });
	const { at, isPlaying } = state;
	const last = sequence.steps.length - 1;
	const step = (next: number) => setState((now) => ({ ...now, at: Math.min(Math.max(next, 0), last), isPlaying: false }));
	const play = () => setState((now) => (now.isPlaying ? { ...now, isPlaying: false } : { ...now, at: now.at === last ? 0 : now.at, isPlaying: true }));

	useEffect(() => {
		if (!isPlaying) return;
		const timer = setTimeout(() => setState((now) => (now.at >= last ? { ...now, isPlaying: false } : { ...now, at: now.at + 1 })), PACE);
		return () => clearTimeout(timer);
		// at isn't read, but each step it reaches sets the timer for the next
		// oxlint-disable-next-line react/exhaustive-effect-dependencies
	}, [isPlaying, at, last]);

	// The newest part stays in view as the conversation grows
	const scroller = useRef<HTMLDivElement>(null);
	useEffect(() => {
		const element = scroller.current;
		if (element) element.scrollTo({ top: element.scrollHeight, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
		// Neither is read, but each step and each conversation changes what's at the foot
		// oxlint-disable-next-line react/exhaustive-effect-dependencies
	}, [at, sequence.id]);

	// Only the first conversation starts from nothing, with what to ask first
	const isEmpty = sequence.id === 'overdue' && at === 0;
	const isAnswered = at === last && sequence.followUps;
	const next = () => step(at + 1);

	return (
		<div className="font-sans text-body text-ink md:flex md:h-dvh">
			<Sidebar current={sequence} />
			<div className="flex min-w-0 flex-1 flex-col bg-panel max-md:min-h-dvh md:relative md:z-1 md:my-2 md:mr-2 md:overflow-clip md:rounded-xl md:shadow-panel [--bleed:var(--panel-bleed)]">
				<header className="flex min-h-12 shrink-0 flex-wrap items-center gap-2 border-b border-bleed/8 px-4 py-2">
					<h1 className="flex min-w-0 items-center gap-2 text-control font-medium">
						<Icon name={sequence.icon} className="text-muted" />
						<span className="truncate">{isEmpty ? 'New chat' : sequence.name}</span>
					</h1>
					<Stepper sequence={sequence} at={at} onStep={step} isPlaying={isPlaying} onPlay={play} />
				</header>
				<div ref={scroller} className="flex min-h-0 flex-1 flex-col overflow-auto overscroll-contain">
					{/* No padding at its foot: the composer's own, above its field, is the space under the last of it, the same as
					    under the composer */}
					<div className="mx-auto flex w-full max-w-160 flex-1 flex-col gap-6 px-4 pt-8 md:px-6">
						{/* At the foot, by the composer, where the conversation will start. The margin takes back the gap to the empty
						    list after it, so it ends where a conversation's last message does */}
						{isEmpty && (
							<div className="mt-auto -mb-6 flex flex-col gap-4">
								{/* The 24px mark drawn at 32px, with its margin scaled to match, so its page still lines up with the text */}
								<span className="flex [&>svg]:-ml-1 [&>svg]:size-8">
									<ParchmentLogo size={24} />
								</span>
								<div className="flex flex-col gap-1">
									<p className="text-title">What would you like to know?</p>
									<p className="text-body text-muted">Ask about your invoices, clients and payments, or ask for a view of them.</p>
								</div>
								<Suggestions aria-label="Suggested questions" variant="starter">
									{starters.map(({ question, icon, colour }) => (
										<Suggestion key={question} icon={<Icon name={icon} style={{ color: colour }} />} onPress={next}>
											{question}
										</Suggestion>
									))}
								</Suggestions>
							</div>
						)}
						{/* There from the start, even empty, so the first message arrives. Keyed by the conversation, so one picked
						    from the sidebar opens with its history in place */}
						<MessageList key={sequence.id} aria-label="Conversation">
							{sequence.render(at, next)}
						</MessageList>
						{isAnswered && (
							<Suggestions key={`${sequence.id}-${at}`} aria-label="Follow-up questions" variant="follow-up" className="-mx-2 -mt-4">
								{/* Each plays the conversation again, as there's no more of it written */}
								{sequence.followUps!.map((question) => (
									<Suggestion key={question} onPress={() => setState((now) => ({ ...now, at: 0, isPlaying: true }))}>
										{question}
									</Suggestion>
								))}
							</Suggestions>
						)}
					</div>
					<div className="sticky bottom-0 mx-auto w-full max-w-160 px-4 pt-4 pb-4 before:absolute before:inset-0 before:-z-1 before:mask-[linear-gradient(transparent,black_60%)] before:backdrop-blur-sm md:px-6 md:pt-6 md:pb-6">
						<Composer aria-label="Your question" placeholder="Ask about your invoices" submitIcon={<Icon name="arrow-up" />} description="Enter sends, Shift-Enter starts a new line" onSubmit={() => step(at === last ? 0 : at + 1)} />
					</div>
				</div>
			</div>
		</div>
	);
}
