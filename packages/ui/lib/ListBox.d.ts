import { type ListBoxItemProps, type ListBoxProps, type ListBoxSectionProps } from 'react-aria-components/ListBox';
import { type ReactNode } from 'react';
export type { ListBoxItemProps, ListBoxProps, ListBoxSectionProps };
/** A list of options, as in a select or combo box */
export declare function ListBox<T extends object>(props: ListBoxProps<T>): import("react").JSX.Element;
export declare const listBoxItem: import("tailwind-variants").TVReturnType<{
    isFocused: {
        true: string;
    };
    isPressed: {
        true: string;
    };
    isDisabled: {
        true: string;
    };
}, undefined, "group flex cursor-default items-center gap-3 rounded-(--option-radius) px-(--option-padding-x) py-(--option-padding-y) font-(family-name:--typeface-body) text-control text-(color:--option-text,var(--color-ink)) outline-0 select-none forced-color-adjust-none", undefined, undefined, undefined>;
export declare function truncateText(children: ReactNode): (bigint | import("react").JSX.Element | Iterable<ReactNode> | Promise<string | number | bigint | boolean | Iterable<ReactNode> | import("react").ReactElement<unknown, string | import("react").JSXElementConstructor<any>> | import("react").ReactPortal | null | undefined>)[] | null | undefined;
/** An option with its text as children. It's ticked when selected */
export declare function ListBoxItem(props: ListBoxItemProps): import("react").JSX.Element;
export declare const section: import("tailwind-variants").TVReturnType<{}, undefined, "not-first:mt-1.5 not-first:border-t not-first:border-bleed/8 not-first:pt-1.5", undefined, undefined, undefined>;
/** Options grouped under a Header, which goes first inside it */
export declare function ListBoxSection<T extends object>(props: ListBoxSectionProps<T>): import("react").JSX.Element;
