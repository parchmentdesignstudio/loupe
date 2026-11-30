import { createContext, useContext } from 'react';
import { composeRenderProps } from 'react-aria-components/composeRenderProps';
import { GridList as AriaGridList, GridListHeader as AriaGridListHeader, type GridListHeaderProps, GridListItem as AriaGridListItem, type GridListItemProps, type GridListProps as AriaGridListProps, GridListSection as AriaGridListSection, type GridListSectionProps } from 'react-aria-components/GridList';
import { Checkbox } from './Checkbox.js';
import { focusRing, tv } from './tv.js';

export type { GridListHeaderProps, GridListItemProps, GridListSectionProps };

type Layout = 'stack' | 'grid';

// The list hands its layout to its items, sections and headers
const LayoutContext = createContext<Layout>('stack');

export const gridList = tv({
	base: 'outline-0',
	variants: {
		layout: {
			stack: 'flex flex-col gap-0.5',
			grid: 'grid grid-cols-[repeat(auto-fill,minmax(8rem,1fr))] gap-3',
		},
	},
});

// Its states are React Aria's data attributes. React Aria only hovers an item that can be chosen or acted on, which
// nothing in the HTML says, so there's no :hover to stand in before it hydrates. In a stack the fill deepens from
// hovered to chosen to pressed, and in a grid the chosen tile's edge wins over a hovered one's
export const gridListItem = tv({
	extend: focusRing,
	base: 'group/item relative cursor-default rounded-(--grid-list-item-radius) text-ink transition-[background-color,border-color,box-shadow] duration-fast ease-standard [-webkit-tap-highlight-color:transparent] motion-reduce:transition-none data-disabled:text-muted',
	variants: {
		layout: {
			// The ring sits inside a row, clear of the rows next to it
			stack: [
				'flex items-center gap-3 px-(--grid-list-item-padding-x) py-(--grid-list-item-padding-y) font-(family-name:--typeface-body) text-control -outline-offset-2',
				'data-hovered:not-data-selected:not-data-pressed:bg-bleed/4 data-selected:not-data-pressed:bg-bleed/8 data-pressed:bg-bleed/12',
			],
			// Two pixels of ink when chosen, from the border and a ring over it, so nothing moves
			grid: [
				'flex flex-col gap-2 border border-bleed/8 p-2 font-(family-name:--typeface-body) text-control',
				'data-hovered:not-data-selected:border-bleed/24 data-selected:border-(--grid-list-item-selected-edge,var(--color-ink)) data-selected:shadow-[0_0_0_1px_var(--grid-list-item-selected-edge,var(--color-ink))]',
			],
		},
	},
});

const empty = tv({
	base: 'col-span-full py-2 font-(family-name:--typeface-body) text-label text-muted',
	variants: {
		layout: {
			stack: 'px-3',
			grid: '',
		},
	},
});

export interface GridListProps<T> extends AriaGridListProps<T> {
	/** Stack lays the items out as rows, and grid as tiles that wrap. Give the list a className to set its own columns */
	layout?: Layout;
}

/** Items to choose or act on, as rows or tiles, which can hold buttons of their own. Give it an aria-label */
export function GridList<T extends object>({ layout = 'stack', renderEmptyState, ...props }: GridListProps<T>) {
	return (
		<LayoutContext.Provider value={layout}>
			<AriaGridList
				{...props}
				layout={layout}
				renderEmptyState={renderEmptyState && ((state) => <div className={empty({ layout })}>{renderEmptyState(state)}</div>)}
				className={composeRenderProps(props.className, (className) => gridList({ layout, className }))}
			/>
		</LayoutContext.Provider>
	);
}

const selection = tv({
	base: 'py-0',
	variants: {
		layout: {
			stack: '',
			// Over the tile's corner, where it's out of the way of a caption
			grid: 'absolute top-3 right-3 z-1',
		},
	},
});

/** An item in a GridList. With several to choose, it shows a checkbox. Its content can follow its state, as in group-data-[selected]/item:border-ink */
export function GridListItem<T extends object>(props: GridListItemProps<T>) {
	const layout = useContext(LayoutContext);
	const textValue = props.textValue ?? (typeof props.children === 'string' ? props.children : undefined);
	return (
		<AriaGridListItem {...props} textValue={textValue} className={composeRenderProps(props.className, (className) => gridListItem({ layout, className }))}>
			{composeRenderProps(props.children, (children, { selectionMode, selectionBehavior }) => (
				<>
					{selectionMode === 'multiple' && selectionBehavior === 'toggle' && <Checkbox slot="selection" className={selection({ layout })} />}
					{children}
				</>
			))}
		</AriaGridListItem>
	);
}

const section = tv({
	variants: {
		layout: {
			stack: 'flex flex-col gap-0.5 not-first:mt-3',
			// Spans the list and takes its columns, so tiles line up from one section to the next
			grid: 'col-span-full grid grid-cols-subgrid gap-3 not-first:mt-3',
		},
	},
});

/** Items grouped under a GridListHeader, which goes first inside it */
export function GridListSection<T extends object>(props: GridListSectionProps<T>) {
	const layout = useContext(LayoutContext);
	return <AriaGridListSection {...props} className={section({ layout, className: props.className })} />;
}

const header = tv({
	base: 'font-(family-name:--typeface-mono) text-label text-muted',
	variants: {
		layout: {
			stack: 'px-3 pt-2 pb-1',
			grid: 'col-span-full',
		},
	},
});

/** A section's heading, first inside a GridListSection */
export function GridListHeader(props: GridListHeaderProps) {
	const layout = useContext(LayoutContext);
	return <AriaGridListHeader {...props} className={header({ layout, className: props.className })} />;
}
