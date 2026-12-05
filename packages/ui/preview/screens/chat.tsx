import { type Key, type ReactNode, createContext, useContext, useEffect, useRef, useState } from 'react';
import type { IconName } from '@parchment/icons';
import { Icon } from '@parchment/icons/react';
import { useArriving } from '../../src/arriving.js';
import {
	Activity,
	ActivityGroup,
	Approval,
	Button,
	Chip,
	Code,
	Composer,
	FileBadge,
	Header,
	Link,
	ListBoxItem,
	Menu,
	MenuItem,
	MenuSection,
	MenuTrigger,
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
	Tooltip,
	TooltipTrigger,
} from '../../src/index.js';
import { type Effort, ModelMenu } from '../blocks/chat.js';
import {
	ChatCustomiser,
	ChatLogoButton,
	type ChatTheme,
	type CustomisationEntry,
	chatBubbleClass,
	chatThemeStyle,
	defaultChatTheme,
	describeChatTheme,
	hasChatTint,
	sameChatTheme,
	useChatTheme,
} from '../chat-theme.js';
import { LiveCode } from '../code-block.js';
import { models } from '../genui/models.mjs';
import { addressOf, navigate, useAddress } from '../router.js';

const ChatThemeContext = createContext<ChatTheme>(defaultChatTheme);

function UserMessage({ children }: { children: ReactNode }) {
	const theme = useContext(ChatThemeContext);
	return (
		<Message from="user" variant={hasChatTint(theme) ? 'tint' : 'secondary'} className={chatBubbleClass(theme)}>
			{children}
		</Message>
	);
}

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
	/** Which step to open on; its last unless set */
	initialStep?: number;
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
					<UserMessage>Which invoices are overdue?</UserMessage>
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
										<Source href="/screens/chat/overdue">Collections guide</Source>
										<Source href="/screens/chat/overdue">Invoices</Source>
										<Source href="https://www.gov.uk/late-commercial-payments-interest-debt-recovery">Late payment rules</Source>
										<Source href="/screens/chat/overdue">Halden & Co</Source>
										<Source href="/screens/chat/overdue">Northwind Studio</Source>
									</Sources>
								</>
							)}
						</Message>
					)}
					{at >= 5 && <UserMessage>Which of them has been late before?</UserMessage>}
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
		initialStep: 2,
		followUps: ['Pin it to the sidebar', 'Share it with Sam'],
		render: (at, next) => (
			<>
				<UserMessage>Save the overdue invoices as a view</UserMessage>
				{at >= 1 && (
					<Message from="assistant">
						<Activity state={at === 1 ? 'working' : 'done'}>{at === 1 ? 'Drawing the view' : 'Drew the view'}</Activity>
						{at >= 2 && (
							<Approval
								details={<LiveCode title="overdue.json" code={overdueView} isCopyable={false} highlight={{ language: 'json' }} />}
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
				<UserMessage>Email reminders to all five</UserMessage>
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
				<UserMessage>Chase Halden & Co for their invoice</UserMessage>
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
				<UserMessage>How did we do last quarter?</UserMessage>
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

// Which conversation, from the address, such as /screens/chat/save-view (or /screens/chat/new for a fresh chat)
const useChatRoute = () => {
	const address = useAddress(typeof location === 'undefined' ? 'screens/chat' : addressOf());
	const segment = address.split('/')[2] ?? '';
	const isNew = segment === 'new';
	const sequence = sequences.find((each) => each.id === segment) ?? sequences[0];
	return { segment, isNew, sequence };
};

// Long enough to read a step before the next arrives
const PACE = 1600;

function Sidebar({ selectedRoute, onNewChat }: { selectedRoute: string; onNewChat: () => void }) {
	return (
		<Navigation aria-label="Conversations" hasDivider={false} className="bg-ground [--navigation-width:--spacing(64)]">
			<div className="-mt-2 flex items-center px-1">
				<Link href="/screens" aria-label="Back to loupe’s screens" variant="plain" className="flex size-8 items-center justify-center [--link-radius:var(--radius-lg)] hover:bg-bleed/4">
					<Icon name="house" />
				</Link>
			</div>
			<Button variant="secondary" start={<Icon name="plus" />} onPress={onNewChat} align="start">
				New chat
			</Button>
			{/* In a folder, as the tree marks the current page only inside one */}
			<NavigationTree aria-label="Conversations" selectedRoute={selectedRoute} defaultExpandedKeys={['chats']}>
				<NavigationTreeItem id="chats" textValue="Chats">
					<NavigationTreeItemContent>
						<span className="flex items-center gap-2.5">
							<Icon name="bubble-left" className="text-muted" />
							Chats
						</span>
					</NavigationTreeItemContent>
					{sequences.map((sequence) => (
						<NavigationTreeItem key={sequence.id} id={sequence.id} href={`/screens/chat/${sequence.id}`} textValue={sequence.name}>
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

const contextItems: { id: string; name: string; icon: IconName }[] = [
	{ id: 'page', name: 'Overdue invoices', icon: 'tablecells' },
	{ id: 'guide', name: 'Collections guide', icon: 'book-closed' },
	{ id: 'halden', name: 'Halden & Co', icon: 'briefcase' },
];

function FileLabel({ name }: { name: string }) {
	const dot = name.lastIndexOf('.');
	const stem = dot > 0 ? name.slice(0, dot) : name;
	return (
		<>
			<FileBadge name={name} />
			<span className="max-w-40 truncate">{stem}</span>
		</>
	);
}

function ChatComposer({ onSubmit }: { onSubmit: () => void }) {
	const [model, setModel] = useState(models[0].id);
	const [effort, setEffort] = useState<Effort>('medium');
	const [attached, setAttached] = useState<string[]>(['page']);
	const [files, setFiles] = useState<string[]>(['q4-invoices.csv']);
	const fileInput = useRef<HTMLInputElement>(null);
	const [page, ...extras] = contextItems;
	const hasPage = attached.includes(page.id);
	const shownExtras = extras.filter((item) => attached.includes(item.id));

	const select = (keys: 'all' | Set<Key>, among: string[]) => {
		if (keys === 'all') return;
		const others = attached.filter((id) => !among.includes(id));
		setAttached([...others, ...among.filter((id) => keys.has(id))]);
	};

	return (
		<>
			<input
				ref={fileInput}
				type="file"
				multiple
				hidden
				onChange={(event) => {
					const picked = [...(event.currentTarget.files ?? [])].map((file) => file.name);
					if (picked.length) setFiles((list) => [...list, ...picked.filter((name) => !list.includes(name))]);
					event.currentTarget.value = '';
				}}
			/>
			<Composer
				aria-label="Your question"
				placeholder="Ask about your invoices"
				submitIcon={<Icon name="arrow-up" />}
				description="Enter sends, Shift-Enter starts a new line"
				context={
					<>
						<TooltipTrigger>
							<Chip
								size="medium"
								variant={hasPage ? 'outline' : 'dashed'}
								aria-label={`Send ${page.name} with the question`}
								aria-pressed={hasPage}
								onPress={() => setAttached(hasPage ? attached.filter((id) => id !== page.id) : [...attached, page.id])}
							>
								<Icon name={page.icon} className="text-muted" />
								{page.name}
							</Chip>
							<Tooltip placement="top">{hasPage ? 'Remove' : 'Include'}</Tooltip>
						</TooltipTrigger>
						{shownExtras.map((item) => (
							<TooltipTrigger key={item.id}>
								<Chip size="medium" variant="outline" aria-label={`Remove ${item.name}`} onPress={() => setAttached(attached.filter((id) => id !== item.id))}>
									<Icon name={item.icon} className="text-muted" />
									{item.name}
								</Chip>
								<Tooltip placement="top">Remove</Tooltip>
							</TooltipTrigger>
						))}
						{files.map((name) => (
							<TooltipTrigger key={name}>
								<Chip size="medium" variant="outline" aria-label={`Remove ${name}`} onPress={() => setFiles(files.filter((each) => each !== name))}>
									<FileLabel name={name} />
								</Chip>
								<Tooltip placement="top">Remove</Tooltip>
							</TooltipTrigger>
						))}
					</>
				}
				start={
					<MenuTrigger>
						<Button variant="ghost" size="small" aria-label="Add context">
							<Icon name="plus" />
						</Button>
						<Menu placement="top start">
							<MenuSection>
								<MenuItem id="files" onAction={() => fileInput.current?.click()}>
									<Icon name="paperclip" />
									Add files…
								</MenuItem>
							</MenuSection>
							<MenuSection selectionMode="multiple" selectedKeys={attached.filter((id) => id === page.id)} onSelectionChange={(keys) => select(keys, [page.id])}>
								<Header>Page</Header>
								<MenuItem id={page.id}>{page.name}</MenuItem>
							</MenuSection>
							<MenuSection
								selectionMode="multiple"
								selectedKeys={attached.filter((id) => id !== page.id)}
								onSelectionChange={(keys) =>
									select(
										keys,
										extras.map((item) => item.id),
									)
								}
							>
								<Header>References</Header>
								{extras.map((item) => (
									<MenuItem key={item.id} id={item.id}>
										{item.name}
									</MenuItem>
								))}
							</MenuSection>
						</Menu>
					</MenuTrigger>
				}
				actions={<ModelMenu model={model} onModelChange={setModel} effort={effort} onEffortChange={setEffort} />}
				onSubmit={onSubmit}
			/>
		</>
	);
}

interface ThreadCustomisation extends CustomisationEntry {
	atStep: number;
}

// A single conversation's panel, keyed by thread so switching chats in the sidebar mounts it fresh at its settled last
// step under data-arriving — zero stale frames, zero follow-up fade-in flicker, and instant scroll positioning
function Conversation({
	isNew,
	sequence,
	theme,
	onThemeChange,
	customisations,
	onCustomisationsChange,
	onStartSequence,
}: {
	isNew: boolean;
	sequence: Sequence;
	theme: ChatTheme;
	onThemeChange: (next: ChatTheme) => void;
	customisations: ThreadCustomisation[];
	onCustomisationsChange: (updater: (list: ThreadCustomisation[]) => ThreadCustomisation[]) => void;
	onStartSequence: (targetId: string) => void;
}) {
	const last = sequence.steps.length - 1;
	const [at, setAt] = useState(isNew ? 0 : (sequence.initialStep ?? last));
	const [isPlaying, setPlaying] = useState(false);
	const arriving = useArriving<HTMLDivElement>();
	const scroller = useRef<HTMLDivElement>(null);
	const initialAt = useRef(at);
	const hasOpenCustomiser = customisations.some((entry) => !entry.outcome && !entry.isDismissing);

	const scrollToBottom = (instant = false) => {
		const element = scroller.current;
		if (!element) return;
		element.scrollTo({ top: element.scrollHeight, behavior: instant || matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
	};

	const openCustomiser = () => {
		if (hasOpenCustomiser) {
			scrollToBottom();
			return;
		}
		onCustomisationsChange((list) => [...list, { id: crypto.randomUUID(), before: theme, atStep: isNew ? 0 : at }]);
	};
	const dismissCustomiser = (id: string) => {
		onCustomisationsChange((list) => list.map((item) => (item.id === id ? { ...item, isDismissing: true } : item)));
	};
	const removeCustomiser = (id: string) => {
		onCustomisationsChange((list) => list.filter((item) => item.id !== id));
	};
	const approveCustomiser = (entry: ThreadCustomisation) => {
		if (sameChatTheme(theme, entry.before)) {
			dismissCustomiser(entry.id);
			return;
		}
		const outcomeLabel = describeChatTheme(theme);
		onCustomisationsChange((list) => list.map((item) => (item.id === entry.id ? { ...item, outcome: 'approved', outcomeLabel } : item)));
	};
	const denyCustomiser = (entry: ThreadCustomisation) => {
		onThemeChange(entry.before);
		dismissCustomiser(entry.id);
	};

	const step = (next: number) => {
		const target = Math.min(Math.max(next, 0), last);
		if (isNew && target > 0) {
			onStartSequence(sequence.id);
			navigate(`/screens/chat/${sequence.id}`);
		}
		setAt(target);
		setPlaying(false);
	};
	const play = () => {
		if (isNew) {
			onStartSequence(sequence.id);
			navigate(`/screens/chat/${sequence.id}`);
			setAt(0);
			setPlaying(true);
			return;
		}
		if (isPlaying) setPlaying(false);
		else {
			if (at === last) setAt(0);
			setPlaying(true);
		}
	};

	useEffect(() => {
		if (!isPlaying) return;
		const timer = setTimeout(() => {
			if (at >= last) setPlaying(false);
			else setAt((now) => now + 1);
		}, PACE);
		return () => clearTimeout(timer);
	}, [isPlaying, at, last]);

	// Snap to the foot when a thread first opens; smooth-scroll only as new steps arrive within the same thread
	const resolvedCount = customisations.filter((entry) => entry.outcome).length;
	useEffect(() => {
		const element = scroller.current;
		if (!element) return;
		const isInitial = at === initialAt.current && customisations.length === 0;
		initialAt.current = -1;
		element.scrollTo({ top: element.scrollHeight, behavior: isInitial || matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
	}, [at, customisations.length]);

	const isEmpty = isNew || (sequence.id === 'overdue' && at === 0);
	const isAnswered = !isNew && at === last && sequence.followUps;
	const next = () => step(at + 1);
	const earlyCustomisations = customisations.filter((entry) => entry.atStep === 0);
	const lateCustomisations = customisations.filter((entry) => entry.atStep > 0);

	const renderCustomisation = (entry: ThreadCustomisation) => (
		<Message key={entry.id} from="assistant">
			<ChatCustomiser
				theme={theme}
				onChange={onThemeChange}
				outcome={entry.outcome}
				outcomeLabel={entry.outcomeLabel}
				isDismissing={entry.isDismissing}
				showBubblePreview={isEmpty}
				onApprove={() => approveCustomiser(entry)}
				onDeny={() => denyCustomiser(entry)}
				onDismissed={() => removeCustomiser(entry.id)}
			/>
		</Message>
	);

	return (
		<div style={chatThemeStyle(theme)} className="flex min-w-0 flex-1 flex-col bg-panel max-md:min-h-dvh md:relative md:z-1 md:my-2 md:mr-2 md:overflow-clip md:rounded-xl md:shadow-panel [--bleed:var(--panel-bleed)]">
			<header className="flex min-h-12 shrink-0 flex-wrap items-center gap-2 border-b border-bleed/8 px-4 py-2">
				{!isEmpty && <ChatLogoButton theme={theme} isOpen={hasOpenCustomiser} onPress={openCustomiser} size="small" />}
				<h1 className="flex min-w-0 items-center gap-2 text-control font-medium">
					{isEmpty && <Icon name={sequence.icon} className="text-muted" />}
					<span className="truncate">{isEmpty ? 'New chat' : sequence.name}</span>
				</h1>
				<Stepper sequence={sequence} at={at} onStep={step} isPlaying={isPlaying} onPlay={play} />
			</header>
			<div ref={scroller} className="flex min-h-0 flex-1 flex-col overflow-auto overscroll-contain [scrollbar-gutter:stable]">
				{/* No padding at its foot: the composer's own, above its field, is the space under the last of it, the same as
				    under the composer */}
				<div {...arriving} className="mx-auto flex w-full max-w-160 flex-1 flex-col gap-6 px-4 pt-8 md:px-6">
					{/* At the foot, by the composer, where the conversation will start. The margin takes back the gap to the empty
					    list after it, so it ends where a conversation's last message does */}
					{isEmpty && (
						<div className={`mt-auto flex flex-col gap-4 ${customisations.length > 0 ? '' : '-mb-6'}`}>
							<ChatLogoButton theme={theme} isOpen={hasOpenCustomiser} onPress={openCustomiser} />
							<div className="flex flex-col gap-1">
								<p className="text-title">What would you like to know?</p>
								<p className="text-body text-muted">Ask about your invoices, clients and payments, or ask for a view of them.</p>
							</div>
							{customisations.length === 0 && (
								<Suggestions aria-label="Suggested questions" variant="starter">
									{starters.map(({ question, icon, colour }) => (
										<Suggestion key={question} icon={<Icon name={icon} style={{ color: colour }} />} onPress={next}>
											{question}
										</Suggestion>
									))}
								</Suggestions>
							)}
						</div>
					)}
					{/* There from the start, even empty, so the first message arrives */}
					<MessageList aria-label="Conversation">
						{earlyCustomisations.map(renderCustomisation)}
						{sequence.render(at, next)}
						{lateCustomisations.map(renderCustomisation)}
					</MessageList>
					{isEmpty && customisations.length > 0 && !hasOpenCustomiser && (
						<Suggestions aria-label="Suggested questions" variant="starter">
							{starters.map(({ question, icon, colour }) => (
								<Suggestion key={question} icon={<Icon name={icon} style={{ color: colour }} />} onPress={next}>
									{question}
								</Suggestion>
							))}
						</Suggestions>
					)}
					{isAnswered && !hasOpenCustomiser && (
						<Suggestions key={`${sequence.id}-${at}-${resolvedCount}`} aria-label="Follow-up questions" variant="follow-up" className="-mx-2 -mt-4">
							{/* Each plays the conversation again, as there's no more of it written */}
							{sequence.followUps!.map((question) => (
								<Suggestion
									key={question}
									onPress={() => {
										setAt(0);
										setPlaying(true);
									}}
								>
									{question}
								</Suggestion>
							))}
						</Suggestions>
					)}
				</div>
				<div className="sticky bottom-0 mx-auto w-full max-w-160 px-4 pt-4 pb-4 before:absolute before:inset-0 before:-z-1 before:mask-[linear-gradient(transparent,black_60%)] before:backdrop-blur-sm md:px-6 md:pt-6 md:pb-6">
					<ChatComposer onSubmit={() => step(at === last ? 0 : at + 1)} />
				</div>
			</div>
		</div>
	);
}

export function ChatScreen() {
	const { isNew, sequence } = useChatRoute();
	const [theme, setTheme] = useChatTheme();
	const [customisationsByThread, setCustomisationsByThread] = useState<Record<string, ThreadCustomisation[]>>({});
	const threadKey = isNew ? 'new' : sequence.id;
	const selectedRoute = isNew ? '/screens/chat/new' : `/screens/chat/${sequence.id}`;
	const customisations = customisationsByThread[threadKey] ?? [];

	const updateThreadCustomisations = (updater: (list: ThreadCustomisation[]) => ThreadCustomisation[]) =>
		setCustomisationsByThread((all) => ({ ...all, [threadKey]: updater(all[threadKey] ?? []) }));

	const startSequenceFromNew = (targetId: string) =>
		setCustomisationsByThread((all) => {
			const carried = (all.new ?? []).filter((entry) => entry.outcome);
			if (carried.length === 0) return all;
			return {
				...all,
				new: [],
				[targetId]: [...carried, ...(all[targetId] ?? [])],
			};
		});

	const handleNewChat = () => {
		setCustomisationsByThread((all) => (all.new?.length ? { ...all, new: [] } : all));
		navigate('/screens/chat/new');
	};

	return (
		<ChatThemeContext.Provider value={theme}>
			<div className="font-sans text-body text-ink md:flex md:h-dvh">
				<Sidebar selectedRoute={selectedRoute} onNewChat={handleNewChat} />
				<Conversation
					key={threadKey}
					isNew={isNew}
					sequence={sequence}
					theme={theme}
					onThemeChange={setTheme}
					customisations={customisations}
					onCustomisationsChange={updateThreadCustomisations}
					onStartSequence={startSequenceFromNew}
				/>
			</div>
		</ChatThemeContext.Provider>
	);
}
