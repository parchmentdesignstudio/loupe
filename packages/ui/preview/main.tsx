import { Component, type ReactNode, StrictMode, Suspense, lazy, startTransition, useEffect, useLayoutEffect, useReducer, useRef, useState } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import type { SolidIconName } from '@parchment/icons';
import { Icon } from '@parchment/icons/react';
// Loupe's one version, which every package is released at (pnpm bump)
import manifest from '../../../package.json?raw';
import {
	Button,
	Code,
	Disclosure,
	DisclosureHeader,
	DisclosurePanel,
	Link,
	NavigationTree,
	NavigationTreeItem,
	NavigationTreeItemContent,
	RouterProvider,
	Tooltip,
	TooltipTrigger,
} from '../src/index.js';
import defaults from 'virtual:details/defaults';
import { DocsBadge, DocsPage, DocsSearch, DocsSearchButton, DocsShell, type DocsSearchCommand } from '../src/docs.js';
import { Contents, ContentsMenu, type Heading } from './contents.js';
import { lazily } from './lazily.js';
import { Lockup, ParchmentLogo } from './logo.js';
import { pages as searchPages } from './search.js';
import { SettingsDrawer, SettingsPanels, useStored } from './settings.js';
import { forward, href, pageAt } from './routes.js';
import { addressOf, followLinks, navigate, replace, useAddress } from './router.js';
import { finishHydrating, startHydrating, useAsRemembered } from './hydration.js';
import { screenAt } from './screens/index.js';
import { type Entry, areas, blocks, categoryId, library } from './stories.js';
import { drawingSkill, loupeSkill, skillPages, uiSkills } from './skills.js';
import { type Drawn, drawnHtml, setDrawn, useBuilt } from './built.js';
import { LiveCode, Snippet } from './code-block.js';
import { usageOf } from './snippets.js';


// The gallery of evals is a page few visits open, so it's fetched when one does
const Evals = lazy(() => import('./genui/evals/gallery.js').then((module) => ({ default: module.Evals })));

// What's under a page's stories, and the components page's cards, each drawn from what's fetched for the pages that show it
const Reference = lazily(() => import('./reference.js'))('Reference');
const Inspector = lazily(() => import('./inspector.js'))('Inspector');
const Category = lazily(() => import('./blocks/card.js'))('Category');

// Whether a page lists its exports under its stories, read from their defaults, or its tokens, as colour and typography do
const hasReference = (entry?: Entry) => entry?.exports?.some((name) => name in defaults) ?? false;
const hasInspector = (entry?: Entry) => entry?.id === 'colour' || entry?.id === 'typography';

const { version } = JSON.parse(manifest) as { version: string };

// A component page has its code beside it, and so do colour and typography, with their tokens. The other areas of loupe don't

// A group isn't a page of its own, so its key can't be an entry's id, as Navigation is both
const groupKey = (name: string) => `group-${name}`;

const Page = ({ entry }: { entry: Entry }) => (
	<NavigationTreeItem id={entry.id} href={href(entry)} textValue={entry.name}>
		<NavigationTreeItemContent>{entry.name}</NavigationTreeItemContent>
	</NavigationTreeItem>
);

const foundations = library.find((group) => group.name === 'Foundations');
const componentGroups = library.filter((group) => group !== foundations);
// Loupe's own pages, A–Z, with the foundations among them as a folder of their own
const loupePages = [...areas.filter((area) => area.id !== 'blocks'), ...(foundations ? [{ id: groupKey(foundations.name), name: foundations.name }] : [])].toSorted((a, b) =>
	a.name.localeCompare(b.name),
);

const navIcons: Record<string, SolidIconName> = {
	Brand: 'paintpalette',
	Foundations: 'ruler',
	Icons: 'star',
	Screens: 'display',
	Skills: 'graduationcap',
	Actions: 'cursorarrow',
	Forms: 'checkmark-square',
	Data: 'tablecells',
	Feedback: 'info-circle',
	Writing: 'pencil-tip',
	Conversation: 'message',
	Overlays: 'square-on-square',
	Navigation: 'sidebar-left',
};
const navIcon = (name: string) => (navIcons[name] ? <Icon name={navIcons[name]} /> : undefined);

// Icons and Skills are folders among Loupe's pages, and the Loupe skill is a folder within Skills. Icons holds two pages,
// so it starts open and the icons stay one press away. The others start open when the page you land on is inside them
const loupeSkillKey = groupKey('Loupe skill');
function openFolders(current: string) {
	const icons = groupKey('Icons');
	if (current.split('/')[0] !== 'skills') return [icons];
	const inLoupe = current === 'skills/loupe' || skillPages.some((entry) => href(entry) === `/${current}`);
	return inLoupe ? [icons, groupKey('Skills'), loupeSkillKey] : [icons, groupKey('Skills')];
}

// The tree's items, which are the same on every page. Made once, so moving to a page draws only what changed in the
// tree, rather than every item again
const treeItems = (
	<>
		<NavigationTreeItem id="loupe" textValue="Loupe">
			<NavigationTreeItemContent>Loupe</NavigationTreeItemContent>
			{loupePages.map((page) =>
				page.id === groupKey('Foundations') && foundations ? (
					<NavigationTreeItem key={page.id} id={page.id} textValue={page.name}>
						<NavigationTreeItemContent icon={navIcon(page.name)}>{page.name}</NavigationTreeItemContent>
						{foundations.components.map((entry) => (
							<Page key={entry.id} entry={entry} />
						))}
					</NavigationTreeItem>
				) : page.id === 'icons' ? (
					// The icons, then how they're drawn, which is the skill an agent draws them with, so it's under Skills too
					<NavigationTreeItem key={page.id} id={groupKey(page.name)} textValue={page.name}>
						<NavigationTreeItemContent icon={navIcon(page.name)}>{page.name}</NavigationTreeItemContent>
						<NavigationTreeItem id="icons" href="/icons" textValue="Library">
							<NavigationTreeItemContent>Library</NavigationTreeItemContent>
						</NavigationTreeItem>
						<NavigationTreeItem id="icons-drawing" href="/icons/drawing" textValue="Drawing">
							<NavigationTreeItemContent>Drawing</NavigationTreeItemContent>
						</NavigationTreeItem>
					</NavigationTreeItem>
				) : page.id === 'skills' ? (
					// Each skill under its own name. Loupe's is a folder, its rules then a page for each of its references, as the
					// whole skill is too long for one
					<NavigationTreeItem key={page.id} id={groupKey(page.name)} textValue={page.name}>
						<NavigationTreeItemContent icon={navIcon(page.name)}>{page.name}</NavigationTreeItemContent>
						<NavigationTreeItem id="skills" href="/skills" textValue="Overview">
							<NavigationTreeItemContent>Overview</NavigationTreeItemContent>
						</NavigationTreeItem>
						<NavigationTreeItem id={loupeSkillKey} textValue={loupeSkill.name}>
							<NavigationTreeItemContent>{loupeSkill.name}</NavigationTreeItemContent>
							<NavigationTreeItem id="skills-loupe" href={href(loupeSkill)} textValue="Rules">
								<NavigationTreeItemContent>Rules</NavigationTreeItemContent>
							</NavigationTreeItem>
							{skillPages.map((entry) => (
								<Page key={entry.id} entry={entry} />
							))}
						</NavigationTreeItem>
						{[drawingSkill, ...uiSkills].map((entry) => (
							<Page key={entry.id} entry={entry} />
						))}
					</NavigationTreeItem>
				) : (
					<NavigationTreeItem key={page.id} id={page.id} href={`/${page.id}`} textValue={page.name}>
						<NavigationTreeItemContent icon={navIcon(page.name)}>{page.name}</NavigationTreeItemContent>
					</NavigationTreeItem>
				),
			)}
		</NavigationTreeItem>
		<NavigationTreeItem id="components" href="/ui" textValue="Components">
			<NavigationTreeItemContent>Components</NavigationTreeItemContent>
			{componentGroups.map((group) => (
				<NavigationTreeItem key={group.name} id={groupKey(group.name)} textValue={group.name}>
					<NavigationTreeItemContent icon={navIcon(group.name)}>{group.name}</NavigationTreeItemContent>
					{group.components.map((entry) => (
						<Page key={entry.id} entry={entry} />
					))}
				</NavigationTreeItem>
			))}
		</NavigationTreeItem>
		<NavigationTreeItem id="blocks" href="/blocks" textValue="Blocks">
			<NavigationTreeItemContent>Blocks</NavigationTreeItemContent>
			{blocks.map((entry) => (
				<Page key={entry.id} entry={entry} />
			))}
		</NavigationTreeItem>
	</>
);

// Three titles that fold: Loupe's own pages, the components in their groups and the blocks. Components and Blocks are
// pages too, so their titles link to them. The titles start open and the folders closed, bar the one holding the page
// you land on, so the list is short and you can still see where you are
function Tree({ current }: { current: string }) {
	return (
		<NavigationTree
			hasTitles
			hasIcons
			hasFolderTriangles={false}
			aria-label="Loupe"
			selectedRoute={`/${current}`}
			defaultExpandedKeys={['loupe', 'components', 'blocks', ...library.filter((group) => group.components.some((entry) => href(entry) === `/${current}`)).map((group) => groupKey(group.name)), ...openFolders(current)]}
		>
			{treeItems}
		</NavigationTree>
	);
}

// Loupe's name and version, beside the logo in the sidebar and the phone bar. Before 1.0 it's an alpha: usable, as React
// Aria stands behind it, but not yet at the quality to rely on, which 1.0 will mark
const isAlpha = version.startsWith('0.');

function Brand() {
	return (
		<>
			<Link href="/" variant="plain" className="flex items-center">
				<Lockup word="loupe" height={16} />
			</Link>
			<DocsBadge>
				v{version}
				{isAlpha && ' alpha'}
			</DocsBadge>
		</>
	);
}

const searchIcon = <Icon name="magnifyingglass" />;

/** A damped spring from 0 to 1 as a CSS linear() easing. Bounce 0 settles without passing its end, and more passes it further */
function spring(bounce: number, samples = 60) {
	const damping = 1 - bounce;
	const stiffness = 10;
	const ringing = stiffness * Math.sqrt(1 - damping * damping);
	const points = Array.from({ length: samples + 1 }, (_, i) => {
		const t = i / samples;
		if (i === samples) return 1;
		// Critically damped at bounce 0, where there's no ringing to divide by
		if (damping >= 1) return 1 - (1 + stiffness * t) * Math.exp(-stiffness * t);
		return 1 - Math.exp(-damping * stiffness * t) * (Math.cos(ringing * t) + ((damping * stiffness) / ringing) * Math.sin(ringing * t));
	});
	return `linear(${points.map((point) => Number(point.toFixed(4))).join(', ')})`;
}

// sidebar-right split into the window's frame and its main pane, as the icons have no parts yet. The pane runs under the
// frame's left edge so no seam shows, and scales from there, so its right edge is what moves: 8.5 open, 11 closed
const frame = 'M3,2 L13,2 C13.552,2 14,2.448 14,3 L14,13 C14,13.552 13.552,14 13,14 L3,14 C2.448,14 2,13.552 2,13 L2,3 C2,2.448 2.448,2 3,2 Z M3.5,3.5 L3.5,12.5 L12.5,12.5 L12.5,3.5 Z';
const anchor = 3;
const edges = { open: 8.5, closed: 11 };
// Decided in the icon motion prototype: still on hover, a 1.5px lean towards where a press takes it, then a 500ms spring
const lean = 1.5;
const settle = `scale 500ms ${spring(0.3)}`;
const answer = 'scale 150ms cubic-bezier(0.23, 1, 0.32, 1)';

/** The settings toggle's icon. Pressing leans the pane towards where the press takes it, and letting go springs it there */
function SidebarIcon({ isOpen, isPressed }: { isOpen: boolean; isPressed: boolean }) {
	const edge = (isOpen ? edges.open : edges.closed) + (isPressed ? (isOpen ? lean : -lean) : 0);
	return (
		<svg aria-hidden="true" viewBox="0 0 16 16" className="block size-4 fill-current">
			<path d={frame} fillRule="evenodd" />
			<rect x={anchor} y={3.5} width={edges.open - anchor} height={9} className="origin-[3px_8px] [transform-box:view-box] motion-reduce:transition-none!" style={{ scale: `${(edge - anchor) / (edges.open - anchor)} 1`, transition: isPressed ? answer : settle }} />
		</svg>
	);
}

// Claude, while the preview runs locally, as the key stays on the server. Its drawer, with the conversation in it, is
// fetched only there, so the published preview never loads the chat or the views Claude draws
const hasClaude = import.meta.env.DEV;
const ChatDrawer = lazily(() => import('./assistant.js'))('ChatDrawer');

/** Opens or closes the chat with Claude, marked expanded while it's open */
function ChatButton({ isOpen, onToggle, tooltip }: { isOpen: boolean; onToggle: () => void; tooltip?: boolean }) {
	const label = isOpen ? 'Hide chat' : 'Ask Loupe';
	const button = (
		<Button variant="ghost" shape="full" size="small" aria-label={label} aria-expanded={isOpen} onPress={onToggle}>
			<Icon name="bubble-left" />
		</Button>
	);
	if (!tooltip) return button;
	return (
		<TooltipTrigger>
			{button}
			<Tooltip>{label}</Tooltip>
		</TooltipTrigger>
	);
}

// Claude and the settings beside the page, at the card's top end, where they stay as either opens
function Toggles({ isOpen, onToggle, isChatting, onChat }: { isOpen: boolean; onToggle: () => void; isChatting: boolean; onChat: () => void }) {
	const label = isOpen ? 'Hide settings' : 'Show settings';
	return (
		<>
			{hasClaude && <ChatButton isOpen={isChatting} onToggle={onChat} tooltip />}
			<TooltipTrigger>
				<Button variant="ghost" shape="full" size="small" aria-label={label} aria-expanded={isOpen} onPress={onToggle}>
					{({ isPressed }) => <SidebarIcon isOpen={isOpen} isPressed={isPressed} />}
				</Button>
				<Tooltip>{label}</Tooltip>
			</TooltipTrigger>
		</>
	);
}

// A story that throws shows its error in its own box, rather than blanking the whole page
class StoryBoundary extends Component<{ children: ReactNode }, { error?: Error }> {
	state: { error?: Error } = {};
	static getDerivedStateFromError(error: Error) {
		return { error };
	}
	render() {
		if (!this.state.error) return this.props.children;
		return (
			<div className="flex w-full flex-col items-start gap-3 rounded-lg bg-danger/8 p-4">
				<p className="text-control text-danger">{this.state.error.message}</p>
				<Button variant="secondary" size="small" onPress={() => this.setState({ error: undefined })}>
					Try again
				</Button>
			</div>
		);
	}
}

// A page's stories. Its address names what its playgrounds remember, as it's the page they're on
function Stories({ entry, heading: Heading, page }: { entry: Entry; heading: 'h2' | 'h3'; page: string }) {
	const drawn = useAsRemembered(page);
	if (entry.empty) return <div className="rounded-lg border border-bleed/8">{entry.empty()}</div>;
	return entry.stories.map((story, index) => (
		<section key={story.name} id={`${entry.id}-${index}`} className="flex scroll-mt-25 md:scroll-mt-18 flex-col gap-3">
			<Heading className="font-sans text-label text-muted">{story.name}</Heading>
			{/* A ground reaches past the column by its padding, so what's on it lines up with the text */}
			<div className={['flex flex-wrap items-center gap-2', story.ground ? `-mx-4 rounded-lg px-4 py-6 md:-mx-6 md:px-6 ${story.ground}` : 'border-t border-bleed/8 py-6', story.box].filter(Boolean).join(' ')}>
				<StoryBoundary>
					<story.render key={drawn} />
				</StoryBoundary>
			</div>
		</section>
	));
}

// What's under a page's stories is drawn once the stories are on screen, and in a transition. A page comes up without
// waiting for its tables, which hold a preview for every option, and a press isn't kept waiting by them either
function Later({ children }: { children: ReactNode }) {
	const [isDue, setDue] = useState(false);
	const place = useRef<HTMLSpanElement>(null);
	useLayoutEffect(() => {
		// Under a page with little above it, it's on screen from the start, so it's drawn with the page rather than
		// arriving a moment after and moving what's below
		if ((place.current?.getBoundingClientRect().top ?? Infinity) < window.innerHeight) return setDue(true);
		const handle = requestAnimationFrame(() => startTransition(() => setDue(true)));
		return () => cancelAnimationFrame(handle);
	}, []);
	return isDue ? children : <span ref={place} />;
}

// A part of the page's introduction, headed as a story is
function Part({ name, children }: { name: string; children: ReactNode }) {
	return (
		<section className="flex flex-col gap-3 pt-6">
			<h2 className="font-sans text-label text-muted">{name}</h2>
			<div className="border-t border-bleed/8 pt-4">{children}</div>
		</section>
	);
}

// What the page's playground builds: as the build highlighted it, for the page as it was drawn, and highlighted in the
// browser once the playground's controls change it. Closed to start, as the preview's Copy code gives the same
function Built() {
	const code = useBuilt();
	if (!code) return null;
	const html = drawnHtml(code);
	const props = { code, copyIcon: <Icon name="square-on-square" />, copiedIcon: <Icon name="checkmark" /> };
	return (
		<Disclosure size="small" className="pt-6">
			<DisclosureHeader level={2} indicator="triangle" variant="quiet">
				Component
			</DisclosureHeader>
			<DisclosurePanel>
				<div className="mt-3 border-t border-bleed/8 pt-4">{html ? <Code {...props} html={html} /> : <LiveCode {...props} highlight={{ language: 'tsx' }} />}</div>
			</DisclosurePanel>
		</Disclosure>
	);
}

// The page's import line, or how to use what it shows, as a block like the Component one below it, highlighted as the
// preview built
function Usage({ code }: { code: string }) {
	return <Snippet code={code} copyIcon={<Icon name="square-on-square" />} copiedIcon={<Icon name="checkmark" />} />;
}

// The page's name and what it is, above the stories, so the columns beside them start level with the first
function Title({ entry }: { entry?: Entry }) {
	return entry ? (
		<header className="flex flex-col gap-2">
			<h1 className="text-title">{entry.name}</h1>
			<p className="text-pretty text-muted">{entry.description}</p>
			{(entry.exports || entry.usage) && (
				<Part name="Import">
					<Usage code={usageOf(entry)} />
				</Part>
			)}
			<Built />
		</header>
	) : (
		<header className="flex flex-col gap-2">
			<h1 className="flex items-center gap-1.5 text-title">
				<ParchmentLogo size={24} />
				loupe/ui
			</h1>
			<p className="text-muted">Each component in its states. Tab through to see the focus rings.</p>
		</header>
	);
}

// Every component's stories on one page, or every block's
function Overview({ entries, page }: { entries: Entry[]; page: string }) {
	return entries.map((entry) => (
		<section key={entry.id} id={entry.id} className="flex scroll-mt-25 md:scroll-mt-18 flex-col gap-6">
			<h2 className="text-title">{entry.name}</h2>
			<Stories entry={entry} heading="h3" page={page} />
		</section>
	));
}

// A screen fills the window on its own, without loupe's sidebar and bar around it
/** A page's title, as the browser's tab shows it */
export function titleOf(asked: string) {
	const screen = screenAt(asked);
	if (screen) return `${screen.name} · loupe`;
	const address = forward(asked) ?? asked;
	const entry = pageAt(address)?.entry;
	return entry ? `${entry.name} · loupe` : address === 'ui' ? 'ui · loupe' : 'loupe';
}

/** The preview at an address, which it follows from there */
export function Root({ initial }: { initial: string }) {
	const address = useAddress(initial);
	// What's shown beside each component updates in place as its code changes, so draw it again when it does
	const [, redraw] = useReducer((count: number) => count + 1, 0);
	useEffect(() => {
		window.addEventListener('loupe:details', redraw);
		return () => window.removeEventListener('loupe:details', redraw);
	}, []);
	useEffect(followLinks, []);
	// Last of the effects as the page first comes to life, so what's drawn after it reads what the reader set
	useLayoutEffect(finishHydrating, []);
	const screen = screenAt(address);
	useEffect(() => {
		if (screen) document.title = titleOf(address);
	}, [screen, address]);
	// React Aria's links, as in the navigation and the breadcrumbs, move within the page rather than loading another
	return (
		<RouterProvider navigate={navigate}>
			{address === 'evals' ? (
				<Suspense fallback={null}>
					<Evals />
				</Suspense>
			) : screen ? (
				<screen.render />
			) : (
				<Preview asked={address} />
			)}
		</RouterProvider>
	);
}

// The address comes from Root, which already follows it. Following it here as well drew every page twice, once for each
function Preview({ asked }: { asked: string }) {
	const address = forward(asked) ?? asked;
	const page = pageAt(address);
	const entry = page?.entry;
	// A page that lists others: ui its components, as cards under each group, and Blocks its blocks once there are some
	const isComponents = address === 'ui';
	const listed = entry?.id === 'blocks' && blocks.length > 0 ? blocks : undefined;
	const shown = useRef(address);
	const scroller = useRef<HTMLElement>(null);
	const [settings, setSettings] = useStored<'open' | 'closed'>('settings', 'closed');
	const [chat, setChat] = useStored<'open' | 'closed'>('chat', 'closed');
	const isOpen = settings === 'open';
	const isChatting = hasClaude && !isOpen && chat === 'open';
	const [isSearching, setSearching] = useState(false);
	const search = () => setSearching(true);

	const headings: Heading[] = isComponents
				? componentGroups.map(({ name }) => ({ id: categoryId(name), name }))
				: listed
				? listed.map(({ id, name }) => ({ id, name }))
				: entry
					? [...entry.stories.map((story, index) => ({ id: `${entry.id}-${index}`, name: story.name })), ...(hasReference(entry) ? [{ id: 'api', name: 'API reference' }] : []), ...(hasInspector(entry) ? [{ id: 'code', name: 'Code' }] : [])]
					: [];

	// An old address, such as /button, is swapped for where it lives now, so going back skips it
	useEffect(() => {
		if (address !== asked) replace(`/${address}`);
	}, [address, asked]);

	useEffect(() => {
		document.title = titleOf(address);
	}, [address]);

	useEffect(() => {
		if (shown.current === address) return;
		shown.current = address;
		window.scrollTo(0, 0);
		scroller.current?.scrollTo(0, 0);
	}, [address]);

	// One drawer beside the page at a time, so the page keeps the room to be read: opening one closes the other
	const openSettings = (next: boolean) => {
		setSettings(next ? 'open' : 'closed');
		if (next) setChat('closed');
	};
	const toggle = () => openSettings(!isOpen);
	const openChat = (next: boolean) => {
		setChat(next ? 'open' : 'closed');
		if (next) setSettings('closed');
	};

	const commands = useComposeCommands();

	return (
		<>
			<DocsShell
				brand={<Brand />}
				nav={<Tree current={address} />}
				navLabel="Components"
				home={{ name: 'loupe', href: '/' }}
				trail={page?.trail ?? []}
				barStart={headings.length > 0 && <ContentsMenu headings={headings} />}
				actions={<DocsSearchButton onPress={search} icon={searchIcon} tooltip="Search ⌘K" />}
				toggles={<Toggles isOpen={isOpen} onToggle={toggle} isChatting={isChatting} onChat={() => openChat(!isChatting)} />}
				isAsideOpen={isOpen || isChatting}
				phoneActions={
					<>
						<DocsSearchButton onPress={search} icon={searchIcon} />
						{hasClaude && <ChatButton isOpen={isChatting} onToggle={() => openChat(!isChatting)} />}
					</>
				}
				drawerEnd={<SettingsPanels />}
				aside={
					<>
						<SettingsDrawer isOpen={isOpen} onOpenChange={openSettings} />
						{hasClaude && (
							<Suspense fallback={null}>
								<ChatDrawer isOpen={isChatting} onOpenChange={openChat} />
							</Suspense>
						)}
					</>
				}
				current={address}
				scrollerRef={scroller}
			>
				<DocsPage header={<Title entry={entry} />} contents={headings.length > 0 && <Contents key={`contents-${address}`} headings={headings} scroller={scroller} />}>
					{/* One boundary for every page, so moving to another keeps this one until the next one's stories arrive */}
					<Suspense fallback={null}>
						{isComponents ? (
							componentGroups.map((group) => <Category key={group.name} name={group.name} id={categoryId(group.name)} />)
						) : listed ? (
							<Overview entries={listed} page={`/${address}`} />
						) : entry ? (
							<>
								<Stories entry={entry} heading="h2" page={`/${address}`} />
								<Later key={address}>
									<Suspense fallback={null}>
										<Reference entry={entry} />
										<Inspector entry={entry} />
									</Suspense>
								</Later>
							</>
						) : (
							<p className="text-muted">Nothing at this address</p>
						)}
					</Suspense>
				</DocsPage>
			</DocsShell>
			<DocsSearch pages={searchPages} commands={commands} isOpen={isSearching} onOpenChange={setSearching} onNavigate={navigate} />
		</>
	);
}

// A library file exports its component beside its tv() styles and helpers, which Fast Refresh won't take, so an edit to
// one would reload the page. Those are named in camelCase and components in PascalCase, so it's told to pass over those,
// and the component is refreshed in place. What else imports them keeps the old ones until the page reloads
if (import.meta.hot) {
	const sources = /\/src\/[^/]+\.tsx?$/;
	Object.assign(window, {
		__getReactRefreshIgnoredExports: ({ id }: { id: string }) => (sources.test(id) ? { includes: (name: string) => /^[a-z]/.test(name) } : []),
	});
}

// What a page draws, fetched before it's first drawn, so it comes up whole rather than its frame first and its stories
// a moment later, which React would hold back while it shows a fallback
export function preloadPage(address: string) {
	const path = forward(address) ?? address;
	const entry = pageAt(path)?.entry;
	const entries = entry?.id === 'blocks' ? blocks : entry ? [entry] : [];
	return Promise.all([...(path === 'ui' ? [Category.preload()] : []), ...entries.flatMap(({ stories }) => stories.map((story) => story.render.preload?.()))]);
}

// In the browser, a page the build drew is brought to life from that drawing, which it says it's the drawing of. A page
// it didn't draw, as in development or at an address that isn't a page, is drawn afresh
function start() {
	const root = document.getElementById('root')!;
	const address = addressOf();
	// An address that's moved, such as /button, goes where it lives now, as the build drew that page
	const moved = forward(address);
	if (address !== '' && moved !== undefined && root.dataset.address !== address) return location.replace(`/${moved}`);
	const app = (
		<StrictMode>
			<Root initial={address} />
		</StrictMode>
	);
	// A page that can't be fetched is drawn all the same, as its stories show what went wrong
	void preloadPage(address)
		.catch(() => {})
		.then(() => {
			if (root.dataset.address !== address) {
				root.replaceChildren();
				createRoot(root).render(app);
				return;
			}
			// What the playground built as the page was drawn, so the Component section comes up as it was drawn
			const drawn = document.getElementById('drawn')?.textContent;
			if (drawn) setDrawn(JSON.parse(drawn) as Drawn);
			startHydrating();
			hydrateRoot(root, app);
		});
}

if (!import.meta.env.SSR) start();

// Compose is on the page in development, from its Vite plugin, and says what it can do. Listing that in search opens
// it from ⌘K, with no button of its own on the page
type ComposeWindow = { parchmentCompose?: { commands(): { id: string; name: string; keys?: string; run(): void }[] } };
const readComposeCommands = (): DocsSearchCommand[] => (typeof window === 'undefined' ? [] : ((window as ComposeWindow).parchmentCompose?.commands() ?? [])).map(({ id, name, keys, run }) => ({ id, name, group: keys ?? 'Compose', onAction: run }));
function useComposeCommands(): DocsSearchCommand[] {
	const [commands, setCommands] = useState<DocsSearchCommand[]>(readComposeCommands);
	useEffect(() => {
		const update = () => setCommands(readComposeCommands());
		update();
		window.addEventListener('compose:change', update);
		return () => window.removeEventListener('compose:change', update);
	}, []);
	return commands;
}
