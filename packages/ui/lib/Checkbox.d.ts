import type { ReactNode } from 'react';
import { type CheckboxProps } from 'react-aria-components/Checkbox';
import { type CheckboxGroupProps as AriaCheckboxGroupProps } from 'react-aria-components/CheckboxGroup';
import { type FieldTextProps } from './Field.js';
export declare const choice: import("tailwind-variants").TVReturnType<{
    isDisabled: {
        true: string;
    };
}, undefined, "group relative flex cursor-default items-start gap-2 py-1 font-(family-name:--typeface-body) text-control text-ink [-webkit-tap-highlight-color:transparent]", undefined, undefined, undefined>;
export declare const checkboxBox: import("tailwind-variants").TVReturnType<{
    isPressed: {
        true: string;
    };
    isInvalid: {
        true: string;
    };
    isDisabled: {
        true: string;
    };
}, undefined, "my-[calc((1lh-1rem)/2)] flex size-4 shrink-0 items-center justify-center rounded-(--checkbox-radius) bg-(--checkbox-fill,var(--color-raised)) text-(color:--checkbox-mark,var(--color-ink)) shadow-raised [--shadow-raised-color:var(--checkbox-shadow)] transition-[scale] duration-fast ease-standard forced-colors:border forced-colors:border-[ButtonText] motion-reduce:transition-none [[data-show-focus]>&]:outline-2", {
    isFocusVisible: {
        true: string;
    };
}, undefined, import("tailwind-variants").TVReturnType<{
    isFocusVisible: {
        true: string;
    };
}, undefined, "outline-0 outline-offset-2 outline-ink forced-colors:outline-[Highlight] focus-visible:not-data-focused:outline-2 data-focus-visible:outline-2 data-[show-focus]:outline-2", undefined, undefined, undefined>>;
/** A checkbox with its label as children. isIndeterminate shows a dash, for a parent of others that are mixed */
export type { CheckboxProps };
export declare function Checkbox(props: CheckboxProps): import("react").JSX.Element;
export interface CheckboxGroupProps extends Omit<AriaCheckboxGroupProps, 'children'>, FieldTextProps {
    children?: ReactNode;
}
/** Checkboxes under one label, sent as one field */
export declare function CheckboxGroup({ label, description, errorMessage, children, ...props }: CheckboxGroupProps): import("react").JSX.Element;
