import { type CSSProperties, type ReactNode, type Ref, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Autocomplete, useFilter } from 'react-aria-components/Autocomplete';
import { Breadcrumb, Breadcrumbs } from './Breadcrumbs.js';
import { Button } from './Button.js';
import { Dialog, Modal } from './Dialog.js';
import { Drawer, DrawerTrigger } from './Drawer.js';
import { Ellipsis, House, MagnifyingGlass } from './glyphs.js';
import { Keyboard } from './Keyboard.js';
import { ListBox, ListBoxItem } from './ListBox.js';
import { Navigation } from './Navigation.js';
import { SearchField } from './SearchField.js';
import { Tooltip, TooltipTrigger } from './Tooltip.js';

// The frame of a design system's docs, as Loupe's own are laid out: its pages in a sidebar on the ground, and the page
// on a panel that scrolls inside, under a bar with where it sits and its tools. On phones a bar across the top, with
// the pages in a drawer. It's coloured by the roles alone, so a site that re-sets them has it in its own colours

export interface DocsCrumb {
	name: string;
	/** Where it goes. A group, which has no page, has none */
	href?: string;
}

export interface DocsShellProps {
	/** The system's logo and name, with its version, at the top of the sidebar and the phone bar */
	brand: ReactNode;
	/** The pages, as a NavigationTree, in the sidebar and the phone's drawer */
	nav: ReactNode;
	/** Names the pages for a screen reader */
	navLabel: string;
	/**
	 * The docs' home, such as all the components. It starts the trail on every width as a house, named for a screen
	 * reader, so there's always a way back to it, and at home it's the house with its name
	 */
	home?: DocsCrumb;
	/**
	 * Where the page sits. With a home, the steps below it, all shown on every width. Without one, from the system's
	 * home down, and on phones the first is left out, as the bar above shows it
	 */
	trail: DocsCrumb[];
	/** Before the breadcrumbs, such as a menu of the page's sections */
	barStart?: ReactNode;
	/** At the bar's end, on wider screens, such as search */
	actions?: ReactNode;
	/** At the phone bar's end, before the button that opens the pages */
	phoneActions?: ReactNode;
	/** Under the pages in the phone's drawer */
	drawerEnd?: ReactNode;
	/** Beside the page, the card's full height, such as settings. Its own bar, 48px tall, sits level with the page's */
	aside?: ReactNode;
	/**
	 * At the card's top end on wider screens, such as the buttons that open what's in aside. They stay put as one opens,
	 * over the end of the page's bar or of the aside's, which leaves them room by reading --docs-toggles, their width
	 */
	toggles?: ReactNode;
	/** Whether what's in aside is open, so the page's bar stops leaving room for the toggles, as they're over the aside */
	isAsideOpen?: boolean;
	/** The page's address. When it changes, the phone's drawer closes to show it */
	current?: string;
	/** The panel that scrolls, for anything that follows its scroll */
	scrollerRef?: Ref<HTMLElement>;
	children: ReactNode;
}

export function DocsShell({ brand, nav, navLabel, home, trail, barStart, actions, phoneActions, drawerEnd, aside, toggles, isAsideOpen = false, current, scrollerRef, children }: DocsShellProps) {
	const [isOpen, setOpen] = useState(false);
	const [togglesWidth, setTogglesWidth] = useState(0);
	const togglesRef = useRef<HTMLDivElement>(null);
	const hasToggles = toggles != null && toggles !== false;
	useLayoutEffect(() => {
		const element = togglesRef.current;
		if (!hasToggles || !element) return;
		const measure = () => setTogglesWidth(element.offsetWidth);
		measure();
		const observer = new ResizeObserver(measure);
		observer.observe(element);
		return () => observer.disconnect();
	}, [hasToggles]);
	const [shown, setShown] = useState(current);
	if (shown !== current) {
		setShown(current);
		setOpen(false);
	}
	return (
		<div className="font-(family-name:--typeface-body) text-body text-ink md:flex">
			{/* Navigation has its own button for phones, which the phone bar takes the place of */}
			<div className="contents max-md:hidden">
				<Navigation aria-label={navLabel} hasDivider={false}>
					{/* As tall as the page's bar and level with it, so the logo lines up with the breadcrumbs */}
					<div className="-mt-4 flex h-12 shrink-0 items-center gap-2.5 px-3">{brand}</div>
					{nav}
				</Navigation>
			</div>
			<header className="sticky top-0 z-20 flex items-center justify-between gap-3 bg-ground px-4 py-2 [--bleed:var(--ground-bleed)] md:hidden">
				<div className="flex items-center gap-2.5">{brand}</div>
				<div className="-mr-1.5 flex items-center gap-1">
					{phoneActions}
					<DrawerTrigger isOpen={isOpen} onOpenChange={setOpen}>
						<Button variant="ghost" shape="full" size="small" aria-label={navLabel}>
							<Ellipsis />
						</Button>
						<Drawer position="end" aria-label={navLabel}>
							<div className="flex flex-col gap-6">
								{nav}
								{drawerEnd && <div className="flex flex-col gap-6 px-3">{drawerEnd}</div>}
							</div>
						</Drawer>
					</DrawerTrigger>
				</div>
			</header>
			{/* On wider screens the page is a card as tall as the window, so what's beside it stays in view. Raised over the
			    sticky columns either side, which would otherwise paint over its shadow. Clipped, not hidden: anything
			    absolute in the page without a positioned parent, such as a screen reader's label, hangs off its bottom,
			    and focus or find would scroll a hidden card to reach it, carrying the toggles up past its top */}
			<div
				className="min-w-0 flex-1 bg-panel md:relative md:z-1 md:my-2 md:mr-2 md:h-[calc(100dvh-1rem)] md:overflow-clip md:rounded-xl md:shadow-shell"
				style={hasToggles ? ({ '--docs-toggles': `${togglesWidth}px` } as CSSProperties) : undefined}
			>
				{/* The card's own bleed, so lines inside suit it, while its shadow keeps the ground's. Clipped, not hidden, so an
				    aside past the card's edge can't scroll it sideways */}
				<div className="flex min-h-full overflow-x-clip [--bleed:var(--panel-bleed)] md:h-full">
					<div className="flex min-w-0 flex-1 flex-col">
						{/* Sticks below the phone's header, which is as tall as its 28px buttons and its padding */}
						<div className="sticky top-11 z-10 flex h-12 shrink-0 items-center justify-between gap-3 border-b border-bleed/8 bg-panel px-4 md:top-0 md:px-5">
							<div className="flex min-w-0 flex-1 items-center gap-2">
								{barStart}
								<Breadcrumbs>
									{home && (
										<Breadcrumb key="home" href={home.href} textValue={home.name}>
											{/* Its name is only read out, until it's the page you're on, where a house alone would say too little */}
											<span className="flex items-center gap-1.5">
												<House />
												<span className={trail.length > 0 ? 'sr-only' : undefined}>{home.name}</span>
											</span>
										</Breadcrumb>
									)}
									{trail.map((crumb, index) => (
										<Breadcrumb key={`${index}${crumb.name}`} href={crumb.href} className={home ? undefined : 'first:max-md:hidden'}>
											{crumb.name}
										</Breadcrumb>
									))}
								</Breadcrumbs>
							</div>
							{/* The toggles are 14px in from the card's end, as a ghost button's 6px pulls them out of the bar's 20px,
							    so with them over this bar, the actions stop 4px before them */}
							{actions && <div className={`-mr-1.5 flex items-center gap-1 max-md:hidden ${hasToggles && !isAsideOpen ? 'md:mr-[calc(var(--docs-toggles)-2px)]' : ''}`}>{actions}</div>}
						</div>
						{/* A container, so the page lays itself out by the room it has, which a drawer beside it takes some of, rather
						    than by the window. On wider screens it scrolls on its own, under the bar, so its scrollbar is beside the
						    page rather than past a drawer, and a drawer scrolls apart from it */}
						<main ref={scrollerRef} data-docs-page className="@container/page min-w-0 flex-1 md:min-h-0 md:overflow-y-auto md:overscroll-contain">
							{children}
						</main>
					</div>
					{aside}
				</div>
				{/* Over whichever bar is at the end, so they don't move as a drawer opens, and keep focus as they're pressed */}
				{hasToggles && (
					<div ref={togglesRef} className="absolute end-3.5 top-0 z-20 flex h-12 items-center gap-1 max-md:hidden">
						{toggles}
					</div>
				)}
			</div>
		</div>
	);
}

export interface DocsPageProps {
	/** The page's name and what it is */
	header: ReactNode;
	/** Its sections, beside it on wide screens */
	contents?: ReactNode;
	/** As wide as the panel, for what needs the room, such as a canvas. Otherwise a column that suits reading */
	isWide?: boolean;
	children: ReactNode;
}

/** A page in DocsShell: its header over what it shows, with its sections beside them from the top on wide screens */
export function DocsPage({ header, contents, isWide, children }: DocsPageProps) {
	const column = isWide ? '' : 'mx-auto max-w-[40rem]';
	return (
		<div className={contents ? '@4xl/page:grid @4xl/page:grid-cols-[13rem_minmax(0,1fr)] @4xl/page:items-start' : undefined}>
			{/* The columns glide over when a drawer beside the page opens, rather than jumping as they recentre */}
			<div className="px-4 pt-10 pb-10 @lg/page:px-10 @4xl/page:col-start-2">
				<div data-drawer-follows className={column}>{header}</div>
			</div>
			{contents}
			<div className="min-w-0 px-4 pb-10 @lg/page:px-10 @4xl/page:col-start-2 @4xl/page:row-start-2">
				<div data-drawer-follows className={`flex flex-col gap-10 ${column}`}>{children}</div>
			</div>
		</div>
	);
}

/** A small pill beside the brand, such as its version */
export function DocsBadge({ children }: { children: ReactNode }) {
	return <span className="rounded-full bg-bleed/8 px-2 py-0.5 font-(family-name:--typeface-mono) text-label text-muted">{children}</span>;
}

export interface DocsSearchButtonProps {
	onPress: () => void;
	/** In place of the magnifying glass */
	icon?: ReactNode;
	/** A tooltip, such as Search ⌘K. Left out on phones */
	tooltip?: string;
}

/** Opens DocsSearch */
export function DocsSearchButton({ onPress, icon, tooltip }: DocsSearchButtonProps) {
	const button = (
		<Button variant="ghost" shape="full" size="small" aria-label="Search" onPress={onPress}>
			{icon ?? <MagnifyingGlass />}
		</Button>
	);
	if (!tooltip) return button;
	return (
		<TooltipTrigger>
			{button}
			<Tooltip>{tooltip}</Tooltip>
		</TooltipTrigger>
	);
}

export interface DocsSearchPage {
	/** Where it is, which is also its key */
	href: string;
	name: string;
	/** What it's in, shown at the row's end */
	group: string;
}

/** Something to do rather than somewhere to go, such as opening a tool */
export interface DocsSearchCommand {
	id: string;
	name: string;
	/** What it belongs to, shown at the row's end */
	group?: string;
	/** Its shortcut, such as ⌥G, shown plain at the row's end in place of its group */
	keys?: string;
	onAction: () => void;
}

export interface DocsSearchProps {
	pages: DocsSearchPage[];
	/** Things to do, listed before the pages and found by name as they are */
	commands?: DocsSearchCommand[];
	isOpen: boolean;
	onOpenChange: (isOpen: boolean) => void;
	/** Called when a page is chosen, in place of window.location.assign (for SPA or client-side routers) */
	onNavigate?: (href: string) => void;
	placeholder?: string;
}

/** Finds a page by name, or a command: type to narrow the list, the arrow keys to move through it, and Enter to go. ⌘K opens it */
export function DocsSearch({ pages, commands = [], isOpen, onOpenChange, onNavigate, placeholder = 'Search components' }: DocsSearchProps) {
	const { contains } = useFilter({ sensitivity: 'base' });

	useEffect(() => {
		const onKey = (event: KeyboardEvent) => {
			if (event.key.toLowerCase() === 'k' && (event.metaKey || event.ctrlKey) && !event.altKey) {
				event.preventDefault();
				onOpenChange(true);
			}
		};
		window.addEventListener('keydown', onKey);
		return () => window.removeEventListener('keydown', onKey);
	}, [onOpenChange]);

	// It opens over the page, outside DocsShell, so it sets its own type
	return (
		<Modal isOpen={isOpen} onOpenChange={onOpenChange} isDismissable placement="top" className="[--modal-max-height:min(28rem,70vh)]">
			<Dialog aria-label="Search" className="flex flex-col gap-2 [--dialog-padding:--spacing(3)] font-(family-name:--typeface-body) text-body">
				{({ close }) => (
					<Autocomplete filter={contains}>
						<SearchField aria-label="Search" placeholder={placeholder} autoFocus />
						<ListBox
							aria-label={commands.length > 0 ? 'Commands and pages' : 'Pages'}
							items={[...commands.map((command) => ({ href: `command:${command.id}`, name: command.name, group: command.group ?? '', keys: command.keys })), ...pages] as (DocsSearchPage & { keys?: string })[]}
							onAction={(key) => {
								close();
								const command = commands.find(({ id }) => `command:${id}` === key);
								if (command) command.onAction();
								else if (onNavigate) onNavigate(String(key));
								else window.location.assign(String(key));
							}}
							renderEmptyState={() => <p className="px-3 py-1.5 font-(family-name:--typeface-body) text-control text-muted">Nothing called that</p>}
							className="-mx-1 -mb-1 min-h-0 flex-1"
						>
							{(page) => (
								<ListBoxItem id={page.href} textValue={page.name}>
									{page.name}
									{page.keys ? (
										<Keyboard variant="plain" className="ms-auto text-label">
											{page.keys}
										</Keyboard>
									) : (
										<span className="ms-auto font-(family-name:--typeface-body) text-label text-muted">{page.group}</span>
									)}
								</ListBoxItem>
							)}
						</ListBox>
					</Autocomplete>
				)}
			</Dialog>
		</Modal>
	);
}
