import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { createContext, useContext } from 'react';
import { composeRenderProps } from 'react-aria-components/composeRenderProps';
import { GridList as AriaGridList, GridListHeader as AriaGridListHeader, GridListItem as AriaGridListItem, GridListSection as AriaGridListSection } from 'react-aria-components/GridList';
import { Checkbox } from './Checkbox.js';
import { focusOutline, tv } from './tv.js';
// The list hands its layout to its items, sections and headers
const LayoutContext = createContext('stack');
export const gridList = tv({
    base: 'outline-0',
    variants: {
        layout: {
            stack: 'flex flex-col gap-(--grid-list-gap)',
            grid: 'grid grid-cols-(--grid-list-columns) gap-3',
            // Tiles at their own sizes, lined up along their feet, as icons of different sizes are
            wrap: 'flex flex-wrap items-end gap-3',
        },
    },
});
// A tile, in a grid or a row that wraps. Two pixels of ink when chosen, from the edge and a ring over it, so nothing moves
const tile = [
    'flex flex-col gap-2 border-(length:--grid-list-tile-edge-width) border-bleed/8 p-(--grid-list-tile-padding) font-(family-name:--typeface-body) text-control outline-offset-(--focus-ring-offset)',
    'data-hovered:not-data-selected:border-bleed/24 data-selected:border-(--grid-list-item-selected-edge,var(--color-ink)) data-selected:shadow-[0_0_0_1px_var(--grid-list-item-selected-edge,var(--color-ink))]',
];
// Its states are React Aria's data attributes. React Aria only hovers an item that can be chosen or acted on, which
// nothing in the HTML says, so there's no :hover to stand in before it hydrates. In a stack the fill deepens from
// hovered to chosen to pressed, and a chosen tile's edge wins over a hovered one's
export const gridListItem = tv({
    extend: focusOutline,
    base: 'group/item cursor-default rounded-(--grid-list-item-radius) text-ink outline-ink forced-colors:outline-[Highlight] transition-[background-color,border-color,box-shadow] duration-fast ease-standard [-webkit-tap-highlight-color:transparent] motion-reduce:transition-none data-disabled:text-muted [:where(&)]:relative',
    variants: {
        layout: {
            // The ring sits inside a row, clear of the rows next to it
            stack: [
                'flex items-center gap-3 px-(--grid-list-item-padding-x) py-(--grid-list-item-padding-y) font-(family-name:--typeface-body) text-control -outline-offset-2',
                'data-hovered:not-data-selected:not-data-pressed:bg-bleed/4 data-selected:not-data-pressed:bg-bleed/8 data-pressed:bg-bleed/12',
            ],
            grid: tile,
            wrap: tile,
        },
    },
});
const empty = tv({
    base: 'col-span-full py-2 font-(family-name:--typeface-body) text-label text-muted',
    variants: {
        layout: {
            stack: 'px-3',
            grid: '',
            wrap: '',
        },
    },
});
/** Items to choose or act on, as rows or tiles, which can hold buttons of their own. Give it an aria-label */
export function GridList({ layout = 'stack', renderEmptyState, ...props }) {
    return (_jsx(LayoutContext.Provider, { value: layout, children: _jsx(AriaGridList, { ...props, layout: layout === 'stack' ? 'stack' : 'grid', renderEmptyState: renderEmptyState && ((state) => _jsx("div", { className: empty({ layout }), children: renderEmptyState(state) })), className: composeRenderProps(props.className, (className) => gridList({ layout, className })) }) }));
}
const selection = tv({
    variants: {
        layout: {
            stack: '',
            // Over the tile's corner, where it's out of the way of a caption
            grid: 'absolute top-3 right-3 z-1',
            wrap: 'absolute top-3 right-3 z-1',
        },
    },
});
/** An item in a GridList. With several to choose, it shows a checkbox. Its content can follow its state, as in group-data-[selected]/item:border-ink */
export function GridListItem(props) {
    const layout = useContext(LayoutContext);
    const textValue = props.textValue ?? (typeof props.children === 'string' ? props.children : undefined);
    return (_jsx(AriaGridListItem, { ...props, textValue: textValue, className: composeRenderProps(props.className, (className) => gridListItem({ layout, className })), children: composeRenderProps(props.children, (children, { selectionMode, selectionBehavior }) => (_jsxs(_Fragment, { children: [selectionMode === 'multiple' && selectionBehavior === 'toggle' && _jsx(Checkbox, { slot: "selection", className: selection({ layout }) }), children] }))) }));
}
const section = tv({
    variants: {
        layout: {
            stack: 'flex flex-col gap-0.5 not-first:mt-3',
            // Spans the list and takes its columns, so tiles line up from one section to the next
            grid: 'col-span-full grid grid-cols-subgrid gap-3 not-first:mt-3',
            wrap: 'flex basis-full flex-wrap items-end gap-3 not-first:mt-3',
        },
    },
});
/** Items grouped under a GridListHeader, which goes first inside it */
export function GridListSection(props) {
    const layout = useContext(LayoutContext);
    return _jsx(AriaGridListSection, { ...props, className: section({ layout, className: props.className }) });
}
const header = tv({
    base: 'font-(family-name:--typeface-mono) text-label text-muted',
    variants: {
        layout: {
            stack: 'px-3 pt-2 pb-1',
            grid: 'col-span-full',
            wrap: 'basis-full',
        },
    },
});
/** A section's heading, first inside a GridListSection */
export function GridListHeader(props) {
    const layout = useContext(LayoutContext);
    return _jsx(AriaGridListHeader, { ...props, className: header({ layout, className: props.className }) });
}
