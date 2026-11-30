import { createContext, useContext } from 'react';
import { composeRenderProps } from 'react-aria-components/composeRenderProps';
import { SelectionIndicator, Tab as AriaTab, TabList as AriaTabList, type TabListProps as AriaTabListProps, TabPanel as AriaTabPanel, type TabPanelProps, type TabProps, Tabs as AriaTabs, type TabsProps } from 'react-aria-components/Tabs';
import { focusRing, tv } from './tv.js';

export type { TabPanelProps, TabProps, TabsProps };

type Orientation = 'horizontal' | 'vertical';

// Tabs hands its orientation to each tab and panel, so a column of tabs has its bar on the side
const OrientationContext = createContext<Orientation>('horizontal');

const tabs = tv({
	base: 'flex',
	variants: {
		orientation: {
			horizontal: 'flex-col gap-(--tabs-gap)',
			vertical: 'items-start gap-8',
		},
	},
});

// A row of tabs scrolls sideways when there are too many. A border would scroll out of view with them, so the line is a
// background, and 4px of padding round the tabs keeps their focus rings from being clipped
const tabList = tv({
	base: 'flex border-bleed/8',
	variants: {
		orientation: {
			horizontal: 'gap-(--tab-list-gap) overflow-x-auto [scrollbar-width:none]',
			vertical: 'shrink-0 flex-col border-s',
		},
		// Flush has no line or room of its own, for a bar that draws them, as under a page's header
		variant: {
			inset: '',
			flush: '',
		},
	},
	compoundVariants: [
		{
			orientation: 'horizontal',
			variant: 'inset',
			class: '-mx-1 -mt-1 bg-[linear-gradient(color-mix(in_oklab,var(--color-bleed)_8%,transparent))] bg-size-[calc(100%-0.5rem)_1px] bg-position-[0.25rem_100%] bg-no-repeat px-1 pt-1 pb-1',
		},
	],
	defaultVariants: { variant: 'inset' },
});

// Chosen or hovered, a tab's text is ink, and muted when it's disabled, by React Aria's data attributes, with the
// browser's own :hover standing in until React Aria hydrates, for a tab that isn't disabled, as React Aria doesn't
// hover those
const tab = tv({
	extend: focusRing,
	base: [
		'flex cursor-default items-center gap-2 rounded-sm py-1.5 font-(family-name:--typeface-body) text-control font-(--tab-font-weight) whitespace-nowrap text-(color:--tab-text,var(--color-muted)) transition-colors duration-fast ease-standard [-webkit-tap-highlight-color:transparent] motion-reduce:transition-none [:where(&)]:relative',
		'data-selected:not-data-disabled:text-(color:--tab-selected-text,var(--color-ink)) data-hovered:text-(color:--tab-selected-text,var(--color-ink)) hover:not-data-disabled:text-(color:--tab-selected-text,var(--color-ink)) data-disabled:text-muted',
	],
	variants: {
		// 32px tall, as a button is
		orientation: {
			horizontal: '',
			vertical: 'ps-4',
		},
	},
});

// React Aria moves the bar to the chosen tab by its translate and size, so those are what transition. It covers the
// list's line, half on it and half above
const indicator = tv({
	base: 'absolute rounded-full bg-(--tab-indicator,var(--color-ink)) transition-[translate,width,height] duration-base ease-move motion-reduce:transition-none',
	variants: {
		orientation: {
			horizontal: '-bottom-1 start-0 h-0.5 w-full',
			vertical: '-start-px top-0 h-full w-0.5',
		},
	},
});

// Beside a column of tabs, a panel's first line of text sits level with the first tab's
const tabPanel = tv({
	extend: focusRing,
	base: 'rounded-lg',
	variants: {
		orientation: {
			horizontal: '',
			vertical: 'min-w-0 flex-1 pt-1.5',
		},
	},
});

/** Panels of content, one shown at a time, chosen from a TabList. orientation="vertical" puts the tabs in a column beside them */
export function Tabs(props: TabsProps) {
	return (
		<OrientationContext.Provider value={props.orientation ?? 'horizontal'}>
			<AriaTabs {...props} className={composeRenderProps(props.className, (className) => tabs({ orientation: props.orientation ?? 'horizontal', className }))} />
		</OrientationContext.Provider>
	);
}

export interface TabListProps<T> extends AriaTabListProps<T> {
	/** Inset in a little room of its own, with a line under a row of tabs, or flush, for a bar that has its own. Inset unless set */
	variant?: 'inset' | 'flush';
}

/** The tabs, with a bar under the chosen one that slides to the next. Give it an aria-label */
export function TabList<T extends object>({ variant, ...props }: TabListProps<T>) {
	const orientation = useContext(OrientationContext);
	return <AriaTabList {...props} className={composeRenderProps(props.className, (className) => tabList({ orientation, variant, className }))} />;
}

/** One tab, with an id its TabPanel shares. With an href, it's a link to the page it shows */
export function Tab(props: TabProps) {
	const orientation = useContext(OrientationContext);
	return (
		<AriaTab {...props} className={composeRenderProps(props.className, (className) => tab({ orientation, className }))}>
			{composeRenderProps(props.children, (children) => (
				<>
					{children}
					<SelectionIndicator className={indicator({ orientation })} />
				</>
			))}
		</AriaTab>
	);
}

/** What a tab shows while it's chosen, with the same id as its Tab */
export function TabPanel(props: TabPanelProps) {
	const orientation = useContext(OrientationContext);
	return <AriaTabPanel {...props} className={composeRenderProps(props.className, (className) => tabPanel({ orientation, className }))} />;
}
