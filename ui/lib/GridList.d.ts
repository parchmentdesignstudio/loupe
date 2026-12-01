import { type GridListHeaderProps, type GridListItemProps, type GridListProps as AriaGridListProps, type GridListSectionProps } from 'react-aria-components/GridList';
export type { GridListHeaderProps, GridListItemProps, GridListSectionProps };
type Layout = 'stack' | 'grid' | 'wrap';
export declare const gridList: import("tailwind-variants").TVReturnType<{
    layout: {
        stack: string;
        grid: string;
        wrap: string;
    };
}, undefined, "outline-0", undefined, undefined, undefined>;
export declare const gridListItem: import("tailwind-variants").TVReturnType<{
    layout: {
        stack: string[];
        grid: string[];
        wrap: string[];
    };
}, undefined, "group/item cursor-default rounded-(--grid-list-item-radius) text-ink outline-ink forced-colors:outline-[Highlight] transition-[background-color,border-color,box-shadow] duration-fast ease-standard [-webkit-tap-highlight-color:transparent] motion-reduce:transition-none data-disabled:text-muted [:where(&)]:relative", {
    isFocusVisible: {
        false: string;
        true: string;
    };
}, undefined, import("tailwind-variants").TVReturnType<{
    isFocusVisible: {
        false: string;
        true: string;
    };
}, undefined, "focus-visible:not-data-focused:outline-2 data-focus-visible:outline-2 data-[show-focus]:outline-2", undefined, undefined, undefined>>;
export interface GridListProps<T> extends Omit<AriaGridListProps<T>, 'layout'> {
    /** Stack lays the items out as rows, grid as tiles in columns, and wrap as tiles at their own sizes in a row that
     * wraps. Set --grid-list-columns on the list for a grid's own columns */
    layout?: Layout;
}
/** Items to choose or act on, as rows or tiles, which can hold buttons of their own. Give it an aria-label */
export declare function GridList<T extends object>({ layout, renderEmptyState, ...props }: GridListProps<T>): import("react").JSX.Element;
/** An item in a GridList. With several to choose, it shows a checkbox. Its content can follow its state, as in group-data-[selected]/item:border-ink */
export declare function GridListItem<T extends object>(props: GridListItemProps<T>): import("react").JSX.Element;
/** Items grouped under a GridListHeader, which goes first inside it */
export declare function GridListSection<T extends object>(props: GridListSectionProps<T>): import("react").JSX.Element;
/** A section's heading, first inside a GridListSection */
export declare function GridListHeader(props: GridListHeaderProps): import("react").JSX.Element;
