import { createContext, type MouseEvent, type ReactNode, useContext, useMemo, useRef } from 'react';
import { composeRenderProps } from 'react-aria-components/composeRenderProps';
import { Cell as AriaCell, type CellProps as AriaCellProps, Collection, Column as AriaColumn, type ColumnProps as AriaColumnProps, type Key, ResizableTableContainer, Row as AriaRow, type RowProps, Table as AriaTable, TableBody as AriaTableBody, type TableBodyProps, TableHeader as AriaTableHeader, type TableHeaderProps, TableLoadMoreItem as AriaTableLoadMoreItem, type TableLoadMoreItemProps, type TableProps as AriaTableProps, TableStateContext, useTableOptions } from 'react-aria-components/Table';
import { Button } from './Button.js';
import { Checkbox } from './Checkbox.js';
import { ChevronDown, Ellipsis } from './glyphs.js';
import { truncateText } from './ListBox.js';
import { Menu, MenuTrigger, type MenuProps } from './Menu.js';
import { focusOutline, tv } from './tv.js';

export type { RowProps, TableBodyProps, TableHeaderProps, TableLoadMoreItemProps };

type Align = 'start' | 'end';
type Density = 'compact' | 'comfortable';

// The scroll box is React Aria's ResizableTableContainer, which works out each column's width from the space there is,
// so cells truncate rather than push the table wider, until every column is at its minimum and the box scrolls sideways.
// Density is a data attribute here, read by the cells with in-data-[density], so it needs no context
// --table-fill is the header's fill, opaque so rows scroll under it: the box's own when raised, and what it sits on when
// flush, which is a panel unless it's set otherwise. The table's own ring stays off, as it always has: its rows and
// cells show where focus is
export const table = tv({
	slots: {
		container: 'isolate scroll-pt-8 overflow-auto text-ink data-[density=compact]:scroll-pt-7 [:where(&)]:relative',
		grid: 'border-separate border-spacing-0 outline-0 -outline-offset-2 outline-ink forced-colors:outline-[Highlight] data-[show-focus]:outline-2',
	},
	variants: {
		// Raised is a box of its own, on a page with other things around it. Flush has no box, for a table that is the page,
		// filling its content edge to edge with the rows' lines running the full width
		variant: {
			raised: { container: 'rounded-(--table-radius) bg-(--table-raised-fill,var(--color-raised)) shadow-panel [--bleed:var(--raised-bleed)] [--table-fill:var(--table-raised-fill,var(--color-raised))]' },
			flush: { container: '[--table-fill:var(--table-flush-fill,var(--color-panel))]' },
		},
	},
	defaultVariants: { variant: 'raised' },
});

// A cell's ring sits inside it, clear of the cells and rows around it and of the box's clipped edge
const inset = tv({ extend: focusOutline, base: '-outline-offset-2 outline-ink forced-colors:outline-[Highlight]' });

// Opaque and sticky, so rows scroll under the header when the box has a height. A column that sorts is ink while it's
// hovered or sorted, by React Aria's data attributes, with the browser's own :hover standing in until it hydrates, as
// React Aria hovers only a column that sorts. It's a group, so its arrow can answer to it too
export const tableColumn = tv({
	extend: inset,
	base: [
		'group/column sticky top-0 cursor-default border-b border-bleed/8 bg-(--table-fill) px-3 py-2 text-start font-(family-name:--typeface-body) text-label font-(--table-column-font-weight) text-(color:--table-column-text,var(--color-muted)) transition-[color] duration-fast ease-standard select-none first:pl-4 last:pr-4 in-data-[density=compact]:py-1.5 motion-reduce:transition-none',
		'data-hovered:text-ink hover:data-allows-sorting:text-ink data-sort-direction:text-ink',
	],
	variants: {
		// The column that holds the checkbox for every row is just as wide as the box, and the next header is opaque and
		// sticky too, so this one sits above it to keep the box's edge and shadow
		hasCheckbox: {
			false: 'z-1',
			true: 'z-2 pr-0',
		},
	},
});

// Chrome draws a row's outline over the rows beside it, and the box clips its ends, so the row's ring is drawn by its
// cells instead, as below. Forced colours drop shadows, so there the outline stays. Its states are React Aria's data
// attributes. React Aria only hovers a row that can be chosen or acted on, which nothing in the HTML says, so there's no
// :hover to stand in before it hydrates. The fill deepens from hovered to chosen to pressed
export const tableRow = tv({
	base: [
		'group/row cursor-default font-(family-name:--typeface-body) text-control text-ink outline-0 transition-[background-color] duration-fast ease-standard [-webkit-tap-highlight-color:transparent] motion-reduce:transition-none',
		'data-hovered:not-data-selected:not-data-pressed:bg-bleed/4 data-selected:not-data-pressed:bg-bleed/8 data-pressed:bg-bleed/12 data-disabled:text-muted',
		'forced-colors:data-focus-visible:outline-2 forced-colors:data-focus-visible:-outline-offset-2 forced-colors:data-focus-visible:outline-[Highlight]',
	],
});

// Hairlines between rows, as a top border on every row but the first, which the header's line already sits above.
// 40px comfortable and 32px compact, from the 20px line
export const tableCell = tv({
	extend: inset,
	base: [
		'border-t border-bleed/8 px-(--table-cell-padding-x) py-(--table-cell-padding-y) align-middle first:pl-4 last:pr-4 in-[tr:first-child]:border-t-0 in-data-[density=compact]:py-(--table-compact-cell-padding-y)',
		// The focused row's ring, 2px of ink inside its edges, as the inset ring on a GridList row
		'group-data-[focus-visible]/row:shadow-[inset_0_2px_var(--color-ink),inset_0_-2px_var(--color-ink)]',
		'group-data-[focus-visible]/row:first:rounded-s-sm group-data-[focus-visible]/row:first:shadow-[inset_0_2px_var(--color-ink),inset_0_-2px_var(--color-ink),inset_2px_0_var(--color-ink)]',
		'group-data-[focus-visible]/row:last:rounded-e-sm group-data-[focus-visible]/row:last:shadow-[inset_0_2px_var(--color-ink),inset_0_-2px_var(--color-ink),inset_-2px_0_var(--color-ink)]',
		'group-data-[focus-visible]/row:only:shadow-[inset_0_0_0_2px_var(--color-ink)]',
		// And the same for data-show-focus on the row
		'group-data-[show-focus]/row:shadow-[inset_0_2px_var(--color-ink),inset_0_-2px_var(--color-ink)]',
		'group-data-[show-focus]/row:first:rounded-s-sm group-data-[show-focus]/row:first:shadow-[inset_0_2px_var(--color-ink),inset_0_-2px_var(--color-ink),inset_2px_0_var(--color-ink)]',
		'group-data-[show-focus]/row:last:rounded-e-sm group-data-[show-focus]/row:last:shadow-[inset_0_2px_var(--color-ink),inset_0_-2px_var(--color-ink),inset_-2px_0_var(--color-ink)]',
		'group-data-[show-focus]/row:only:shadow-[inset_0_0_0_2px_var(--color-ink)]',
	],
	variants: {
		// A cell clips what's too wide for it, but the one that holds a row's checkbox lets the checkbox's ring show
		hasCheckbox: {
			false: 'overflow-hidden',
			true: 'overflow-visible pr-0',
		},
	},
});

const cellContent = tv({
	base: 'flex min-w-0 items-center gap-2',
	variants: {
		align: {
			start: '',
			// Numbers line up by their digits, and the column's widest sets the edge
			end: 'justify-end text-end tabular-nums',
		},
	},
});

export interface TableProps extends Omit<AriaTableProps, 'className'> {
	/** Compact rows are 32px, as tall as a control, for dense data. Comfortable rows are 40px */
	density?: Density;
	/** Raised sits in a box of its own. Flush has none, for a table that fills a page's content edge to edge; on anything but a panel, set --table-fill to its colour */
	variant?: 'raised' | 'flush';
	/** Classes for the box around the table. Give it a height, as in max-h-96, and the rows scroll under a header that stays put */
	className?: string;
}

// Remembers the last row toggled by checkbox so Shift-clicking another checkbox fills the range between them
interface SelectionAnchor {
	get: () => Key | null;
	set: (key: Key) => void;
}
const SelectionAnchorContext = createContext<SelectionAnchor | null>(null);

/**
 * Rows of records under sortable columns, such as customers, invoices or members, on a raised box. Set isRowHeader on
 * the column that names each row, and give the table an aria-label
 */
export function Table({ density = 'comfortable', variant, className, ...props }: TableProps) {
	const { container, grid } = table({ variant });
	const anchorRef = useRef<Key | null>(null);
	const anchor = useMemo<SelectionAnchor>(() => ({ get: () => anchorRef.current, set: (key) => { anchorRef.current = key; } }), []);
	return (
		<SelectionAnchorContext.Provider value={anchor}>
			<ResizableTableContainer data-density={density} className={container({ className })}>
				<AriaTable {...props} className={grid()} />
			</ResizableTableContainer>
		</SelectionAnchorContext.Provider>
	);
}

// An unticked box is raised, like the table under it, so its edge mixes from the table's own bleed to stand apart
const selectionBox = '[--edge:light-dark(color-mix(in_oklab,var(--bleed)_12%,transparent),var(--dark-edge))]';

// With no rows, React Aria counts them all as chosen and ticks the box, so an empty table shows it clear instead
function SelectAll() {
	const isEmpty = useContext(TableStateContext)?.collection.size === 0;
	return <Checkbox slot="selection" className={selectionBox} {...(isEmpty && { isSelected: false })} />;
}

/** The header row, holding a Column for each column. With several rows to choose, it starts with a checkbox that chooses them all */
export function TableHeader<T extends object>({ columns, children, ...props }: TableHeaderProps<T>) {
	const { selectionBehavior, selectionMode } = useTableOptions();
	return (
		<AriaTableHeader {...props}>
			{selectionBehavior === 'toggle' && selectionMode === 'multiple' && (
				<AriaColumn width={36} minWidth={36} className={tableColumn({ hasCheckbox: true })}>
					<SelectAll />
				</AriaColumn>
			)}
			<Collection items={columns} dependencies={props.dependencies}>
				{children}
			</Collection>
		</AriaTableHeader>
	);
}

// The arrow beside a column that sorts. It's always there, so the name doesn't shift when it shows. On hover it hints at
// the first sort, descending, and it turns for ascending, by the data attributes React Aria sets on the column
const sortArrow = [
	'size-4 shrink-0 fill-none stroke-current stroke-[1.5] transition-[rotate,opacity] duration-fast ease-standard motion-reduce:transition-none',
	'group-data-[sort-direction=ascending]/column:rotate-180',
	'group-not-data-sort-direction/column:opacity-0 group-not-data-sort-direction/column:group-data-hovered/column:opacity-40 group-not-data-sort-direction/column:group-hover/column:opacity-40',
].join(' ');

export interface ColumnProps extends AriaColumnProps {
	/** End aligns the column’s header and cells to the right, with tabular figures, for numbers such as amounts. Cells follow their column unless they set their own */
	align?: Align;
}

/** A column’s header. allowsSorting makes it a button that sorts the table, shown by an arrow beside the name. A width, defaultWidth or minWidth is in pixels or a fraction of what’s left, as in 2fr */
export function Column({ align = 'start', ...props }: ColumnProps) {
	// React Aria keeps a column's props on its node in the collection, which is where its cells read align from. It
	// isn't an attribute React Aria passes on to the th
	const withAlign = { ...props, align } as AriaColumnProps;
	return (
		<AriaColumn {...withAlign} className={composeRenderProps(props.className, (className) => tableColumn({ className }))}>
			{composeRenderProps(props.children, (children, { allowsSorting }) => (
				<span className={['flex min-w-0 items-center gap-1', align === 'end' && 'flex-row-reverse'].filter(Boolean).join(' ')}>
					<span className="min-w-0 truncate">{children}</span>
					{allowsSorting && <ChevronDown className={sortArrow} />}
				</span>
			))}
		</AriaColumn>
	);
}

/** The rows, as Row children or from items. renderEmptyState shows in their place when there are none, a string or an EmptyState */
export function TableBody<T extends object>({ renderEmptyState, ...props }: TableBodyProps<T>) {
	return (
		<AriaTableBody
			{...props}
			renderEmptyState={
				renderEmptyState &&
				((state) => {
					const empty = renderEmptyState(state);
					return typeof empty === 'string' ? <div className="px-4 py-3 text-center font-(family-name:--typeface-body) text-control text-muted">{empty}</div> : empty;
				})
			}
		/>
	);
}

const preventShiftSelect = (event: MouseEvent<HTMLSpanElement>) => {
	if (event.shiftKey) event.preventDefault();
};

// React Aria's row checkbox calls toggleSelection without checking shiftKey, so Shift-clicking two checkboxes leaves
// the rows between them untouched. Capturing Shift-click here fills (or clears) the range from the last toggled row
function RowSelectionCheckbox() {
	const state = useContext(TableStateContext);
	const anchor = useContext(SelectionAnchorContext);

	const rowKeyOf = (target: HTMLElement): { keys: Key[]; key: Key } | undefined => {
		if (!state) return;
		const tr = target.closest('tr');
		const rows = tr?.parentElement ? [...tr.parentElement.children] : [];
		const index = tr ? rows.indexOf(tr) : -1;
		const children = state.collection.getChildren?.(state.collection.body.key);
		const keys = children ? [...children].filter((node) => node.type === 'item').map((node) => node.key) : [];
		const key = keys[index];
		return key != null ? { keys, key } : undefined;
	};

	const onClickCapture = (event: MouseEvent<HTMLSpanElement>) => {
		const hit = rowKeyOf(event.currentTarget);
		if (!hit || !state) return;
		const { keys, key } = hit;
		const manager = state.selectionManager;
		if (!event.shiftKey) {
			anchor?.set(key);
			return;
		}
		const fromKey = anchor?.get() ?? manager.focusedKey;
		const fromIndex = fromKey != null ? keys.indexOf(fromKey) : -1;
		const toIndex = keys.indexOf(key);
		if (fromKey == null || fromIndex < 0 || toIndex < 0) {
			anchor?.set(key);
			return;
		}
		event.preventDefault();
		event.stopPropagation();
		const select = manager.isSelected(fromKey);
		const next = manager.isSelectAll ? new Set(keys.filter((each) => !manager.isDisabled(each))) : new Set(manager.selectedKeys);
		const [start, end] = fromIndex < toIndex ? [fromIndex, toIndex] : [toIndex, fromIndex];
		for (let i = start; i <= end; i++) {
			const each = keys[i];
			if (manager.isDisabled(each)) continue;
			if (select) next.add(each);
			else next.delete(each);
		}
		manager.setSelectedKeys(next);
		manager.setFocusedKey(key);
	};

	return (
		<span className="inline-flex" onMouseDownCapture={preventShiftSelect} onClickCapture={onClickCapture}>
			<Checkbox slot="selection" className={selectionBox} />
		</span>
	);
}

/** A row of cells. An href makes it a link and onAction an action; with several to choose, it starts with a checkbox */
export function Row<T extends object>({ columns, children, ...props }: RowProps<T>) {
	const { selectionBehavior, selectionMode } = useTableOptions();
	return (
		<AriaRow {...props} className={composeRenderProps(props.className, (className) => tableRow({ className }))}>
			{selectionBehavior === 'toggle' && selectionMode === 'multiple' && (
				<AriaCell className={tableCell({ hasCheckbox: true })}>
					<RowSelectionCheckbox />
				</AriaCell>
			)}
			<Collection items={columns} dependencies={props.dependencies}>
				{children}
			</Collection>
		</AriaRow>
	);
}

// Reads the column's alignment as the cell renders, where the table's state is to hand
function CellContent({ align, columnIndex, children }: { align?: Align; columnIndex?: number | null; children: ReactNode }) {
	const state = useContext(TableStateContext);
	const column = columnIndex == null ? undefined : state?.collection.columns[columnIndex];
	return <div className={cellContent({ align: align ?? (column?.props as ColumnProps | undefined)?.align ?? 'start' })}>{truncateText(children)}</div>;
}

export interface CellProps extends AriaCellProps {
	/** Overrides the column’s alignment for this cell */
	align?: Align;
}

/** A cell in a Row. Text in it truncates with an ellipsis, and it lines up with its column */
export function Cell({ align, ...props }: CellProps) {
	return (
		<AriaCell {...props} className={composeRenderProps(props.className, (className) => tableCell({ className }))}>
			{composeRenderProps(props.children, (children, { columnIndex }) => (
				<CellContent align={align} columnIndex={columnIndex}>
					{children}
				</CellContent>
			))}
		</AriaCell>
	);
}

export interface RowActionsProps<T> extends Omit<MenuProps<T>, 'aria-label'> {
	/** Names the button for screen readers, as in “Actions for Ada Lovelace” */
	'aria-label': string;
}

/**
 * A menu button for the last cell of a row, holding MenuItems. Pressing it opens the menu without choosing the row.
 * It's 28px, pulled into the row's 20px line, so it doesn't make the row taller; give its column a width of 52
 */
export function RowActions<T extends object>({ 'aria-label': label, placement = 'bottom end', ...props }: RowActionsProps<T>) {
	return (
		<MenuTrigger>
			<Button variant="ghost" size="small" aria-label={label} className="-my-1 [--button-ghost-text:var(--color-muted)] data-hovered:text-ink hover:enabled:text-ink aria-expanded:text-ink">
				<Ellipsis />
			</Button>
			<Menu placement={placement} {...props} />
		</MenuTrigger>
	);
}

/** The last thing in a TableBody when there's more to load: onLoadMore runs as it scrolls into view, and isLoading shows a row saying so */
export function TableLoadMoreItem({ children = 'Loading more…', className, ...props }: TableLoadMoreItemProps) {
	return (
		<AriaTableLoadMoreItem {...props} className={['font-(family-name:--typeface-body) text-label text-muted [&>td]:border-t [&>td]:border-bleed/8 [&>td]:px-4 [&>td]:py-2.5 [&>td]:text-center', className].filter(Boolean).join(' ')}>
			{children}
		</AriaTableLoadMoreItem>
	);
}
