import { Children, createContext, type CSSProperties, isValidElement, type ReactNode, useContext, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Button } from 'react-aria-components/Button';
import { Link } from 'react-aria-components/Link';
import { PreviewTrigger } from 'react-aria-components/PreviewTrigger';
import { ArrowUpRight } from './glyphs.js';
import { Popover } from './Popover.js';
import { focusRing, tv } from './tv.js';

// Where a reply's words came from, as a row of small links under them, so a reader can check them. A row of its own,
// as chips set among the words are taller than a line and push the lines apart. It shows up to two by default (or fewer
// if only one fits on a line) and a chip saying how many more, which shows them all when pressed, so a long list never
// outweighs the answer. Each chip's hit area reaches 44px, as Chip's does, without taking up the room. A brand can set
// --source-border-style, to dotted say
// Folded it's one line, where a source too long for it is cut short rather than pushing the rest onto another. Shown
// in full, it's marked data-expanded, as React Aria marks what it opens, so its classes are the same either way
export const sources = tv({
	slots: {
		base: 'flex min-w-0 flex-nowrap items-center gap-x-(--sources-gap) gap-y-(--sources-row-gap) font-(family-name:--typeface-body) text-label data-expanded:flex-wrap [:where(&)]:relative',
		item: 'flex min-w-0 transition-[opacity,scale] delay-(--delay) duration-base ease-standard motion-reduce:transition-none arrive:scale-[0.975] arrive:opacity-0',
	},
});

// A source's link, or the button for the rest. Hovered or pressed it's ink, by React Aria's data attributes, with the
// browser's own :hover standing in until React Aria hydrates
const chip = tv({
	extend: focusRing,
	base: [
		'relative inline-flex max-w-(--source-max-width) min-w-0 cursor-default items-center gap-(--source-gap) rounded-(--source-radius) border border-bleed/16 px-(--source-padding-x) py-(--source-padding-y) font-(--weight-medium) whitespace-nowrap text-muted [&>img]:size-3.5 [&>img]:shrink-0 [&>svg]:size-3.5 [&>svg]:shrink-0 [border-style:var(--source-border-style,solid)] transition-[border-color,color] duration-fast ease-standard after:absolute after:top-1/2 after:left-1/2 after:size-full after:min-h-11 after:min-w-11 after:-translate-1/2 motion-reduce:transition-none',
		'data-hovered:border-bleed/32 data-hovered:text-ink hover:not-data-disabled:border-bleed/32 hover:not-data-disabled:text-ink data-pressed:text-ink',
	],
});

// A source's link inside the +N preview popover: a compact full-width row with concentric corners inside the popover's
// list padding, matching Menu's options
const row = tv({
	extend: focusRing,
	base: [
		'flex w-full min-w-0 cursor-default items-center gap-2 rounded-(--option-radius) px-2 py-1.5 font-(family-name:--typeface-body) text-label font-(--weight-medium) text-muted [--focus-ring-offset:0px] transition-colors duration-fast ease-standard [&>img]:size-3.5 [&>img]:shrink-0 [&>svg]:size-3.5 [&>svg]:shrink-0 motion-reduce:transition-none',
		'data-hovered:bg-bleed/8 data-hovered:text-ink hover:bg-bleed/8 hover:text-ink data-pressed:bg-bleed/12 data-pressed:text-ink',
	],
});

/** How many sources fit on one line beside a chip for the rest, at least one, which is cut short if it must be */
export function sourcesThatFit(widths: number[], more: number, gap: number, room: number) {
	// Half a pixel of slack, as widths round differently from one measure to the next
	const fits = (shown: number[]) => shown.reduce((sum, width) => sum + width, 0) + gap * Math.max(0, shown.length - 1) <= room + 0.5;
	if (fits(widths)) return widths.length;
	for (let count = widths.length - 1; count > 1; count--) {
		if (fits([...widths.slice(0, count), more])) return count;
	}
	return 1;
}

const NewTabLabelContext = createContext('(opens in a new tab)');
const InPopoverContext = createContext(false);

const moreOf = (count: number) => (count === 1 ? 'Show 1 more source' : `Show ${count} more sources`);

export interface SourcesProps {
	/** Names the list for a screen reader, Sources unless set */
	'aria-label'?: string;
	/** The most to show before a chip for the rest, 2 unless set. However many it's set to, it shows only what fits on one line */
	maxVisible?: number;
	/** What a screen reader hears for the chip for the rest, from how many it shows */
	moreLabel?: (count: number) => string;
	/** What a screen reader hears after a source on another site, (opens in a new tab) unless set */
	newTabLabel?: string;
	/** A Source for each page or site the reply drew on, most relied on first */
	children: ReactNode;
	className?: string;
}

/** The pages and sites a reply drew on, as a row of small links under it */
export function Sources({ 'aria-label': label = 'Sources', maxVisible = 2, moreLabel = moreOf, newTabLabel = '(opens in a new tab)', children, className }: SourcesProps) {
	const all = Children.toArray(children);
	const [isExpanded, setExpanded] = useState(false);
	const { base, item } = sources();
	const [fit, setFit] = useState(all.length);
	const focusFrom = useRef<number>(undefined);
	const listRef = useRef<HTMLUListElement>(null);
	const copyRef = useRef<HTMLDivElement>(null);
	const moreRef = useRef<HTMLSpanElement>(null);

	// Measures a hidden copy of every source rather than what's shown, so fitting never changes what's measured and
	// can't loop. ResizeObserver re-measures when the container or copy changes width; children changes re-run it
	useLayoutEffect(() => {
		const list = listRef.current;
		const copy = copyRef.current;
		const more = moreRef.current;
		if (!list || !copy || !more) return;
		const measure = () => {
			const widths = [...copy.children].map((child) => child.getBoundingClientRect().width);
			const gap = parseFloat(getComputedStyle(list).columnGap) || 0;
			setFit(sourcesThatFit(widths, more.getBoundingClientRect().width, gap, list.getBoundingClientRect().width));
		};
		measure();
		if (typeof ResizeObserver === 'undefined') return;
		const observer = new ResizeObserver(measure);
		observer.observe(list);
		observer.observe(copy);
		return () => observer.disconnect();
	}, []);

	const visible = Math.max(1, Math.min(fit, maxVisible));
	const shown = isExpanded ? all : all.slice(0, visible);
	const hidden = isExpanded ? [] : all.slice(visible);
	const rest = hidden.length;

	// From the keyboard, focus moves on to the first source it showed, as the chip that had it has gone
	useEffect(() => {
		if (!isExpanded || focusFrom.current === undefined) return;
		listRef.current?.querySelectorAll('a')[focusFrom.current]?.focus();
		focusFrom.current = undefined;
	}, [isExpanded]);

	return (
		<NewTabLabelContext.Provider value={newTabLabel}>
			<ul ref={listRef} aria-label={label} data-expanded={isExpanded || undefined} className={base({ className })}>
				{shown.map((source, index) => (
					<li key={isValidElement(source) && source.key != null ? source.key : index} className={item()} style={index >= visible ? ({ '--delay': `${Math.min(index - visible, 3) * 50}ms` } as CSSProperties) : undefined}>
						{source}
					</li>
				))}
				{rest > 0 && (
					<li className={item({ className: 'shrink-0' })}>
						<PreviewTrigger>
							<Button
								aria-label={moreLabel(rest)}
								onPress={(event) => {
									if (event.pointerType === 'keyboard' || event.pointerType === 'virtual') focusFrom.current = visible;
									setExpanded(true);
								}}
								className={chip({ className: 'tabular-nums' })}
							>
								+{rest}
							</Button>
							<Popover placement="bottom start" offset={6} className="max-w-72 min-w-44 p-(--option-list-padding)">
								<InPopoverContext.Provider value={true}>
									<ul aria-label={moreLabel(rest)} className="flex max-h-60 flex-col overflow-auto overscroll-contain">
										{hidden.map((source, index) => (
											<li key={isValidElement(source) && source.key != null ? source.key : index} className="flex min-w-0">
												{source}
											</li>
										))}
									</ul>
								</InPopoverContext.Provider>
							</Popover>
						</PreviewTrigger>
					</li>
				)}
			</ul>
			<div aria-hidden="true" inert className="pointer-events-none invisible absolute h-0 overflow-hidden">
				<div ref={copyRef} className="flex w-max">
					{all.map((source, index) => (
						<span key={isValidElement(source) && source.key != null ? source.key : index} className="flex">
							{source}
						</span>
					))}
				</div>
				<span ref={moreRef} className={chip({ className: 'tabular-nums' })}>
					+{all.length}
				</span>
			</div>
		</NewTabLabelContext.Provider>
	);
}

export interface SourceProps {
	/** Where it is: a page's path, or another site's address */
	href: string;
	/** The page or site's name, short, as it's on one line */
	children: string;
	/** Before the name, such as a company's logo or an Icon, at 14px */
	icon?: ReactNode;
	/** Opens in a new tab, with an arrow after its name. On for an address starting with http unless set */
	isExternal?: boolean;
	className?: string;
}

/** A page or site a reply drew on, as a link in Sources */
export function Source({ href, children, icon, isExternal = /^https?:\/\//.test(href), className }: SourceProps) {
	const newTabLabel = useContext(NewTabLabelContext);
	const inPopover = useContext(InPopoverContext);
	return (
		<Link href={href} target={isExternal ? '_blank' : undefined} rel={isExternal ? 'noopener noreferrer' : undefined} className={inPopover ? row({ className }) : chip({ className })}>
			{icon}
			<span className="min-w-0 truncate">{children}</span>
			{isExternal && (
				<>
					<ArrowUpRight className={`${inPopover ? 'ms-auto ' : ''}size-3.5 shrink-0 fill-none stroke-current stroke-2 rtl:-scale-x-100`} />
					{/* The space is outside the hidden words, as names are joined without one. In a flex row it takes no room */}{' '}
					<span className="sr-only">{newTabLabel}</span>
				</>
			)}
		</Link>
	);
}
