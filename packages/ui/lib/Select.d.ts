import type { ReactNode } from 'react';
import { type SelectProps as AriaSelectProps } from 'react-aria-components/Select';
import { type Size, type FieldTextProps, type FieldVariant } from './Field.js';
export declare const selectTrigger: import("tailwind-variants").TVReturnType<{
    variant: {
        raised: string;
        filled: string;
    };
    size: {
        medium: string;
        small: string;
    };
    isInvalid: {
        true: string;
    };
    isDisabled: {
        true: string;
    };
}, undefined, "flex w-full cursor-default items-center gap-2 rounded-(--field-radius) text-left font-(family-name:--typeface-body) text-control font-(--weight-medium) text-(color:--field-text,var(--color-ink)) [-webkit-tap-highlight-color:transparent] in-data-[show-focus]:outline-2", {
    isFocusVisible: {
        true: string;
    };
}, undefined, import("tailwind-variants").TVReturnType<{
    isFocusVisible: {
        true: string;
    };
}, undefined, "outline-0 outline-offset-2 outline-ink forced-colors:outline-[Highlight] focus-visible:not-data-focused:outline-2 data-focus-visible:outline-2 data-[show-focus]:outline-2", undefined, undefined, undefined>>;
export interface SelectProps<T extends object, M extends 'single' | 'multiple' = 'single'> extends Omit<AriaSelectProps<T, M>, 'children'>, FieldTextProps {
    items?: Iterable<T>;
    /** ListBoxItems, or a function that makes one from each of items */
    children: ReactNode | ((item: T) => ReactNode);
    /** Raised, white with a lift, by default. Filled is flat and grey, for a dense panel of settings */
    variant?: FieldVariant;
    /** 32px tall, or 28px when small, as a button is */
    size?: Size;
    /** An icon before the value, as a button has, to say what a select with no label chooses */
    start?: ReactNode;
}
/** Picks one or more options from a list that opens below it */
export declare function Select<T extends object, M extends 'single' | 'multiple' = 'single'>({ label, description, errorMessage, items, children, variant, size, start, ...props }: SelectProps<T, M>): import("react").JSX.Element;
