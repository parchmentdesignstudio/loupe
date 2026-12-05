import type { ReactNode } from 'react';
import { type CheckboxProps } from 'react-aria-components/Checkbox';
import { type CheckboxGroupProps as AriaCheckboxGroupProps } from 'react-aria-components/CheckboxGroup';
import { type FieldTextProps } from './Field.js';
export declare const choice: import("tailwind-variants").TVReturnType<{
    placement: {
        start: string;
        end: string;
    };
    isInRow: {
        false: string;
        true: string;
    };
}, undefined, "group group/choice flex cursor-default items-start font-(family-name:--typeface-body) text-control text-ink [-webkit-tap-highlight-color:transparent] data-disabled:text-muted forced-colors:data-disabled:text-[GrayText] [:where(&)]:relative", undefined, undefined, undefined>;
/** The ring a choice's box, dot or track shows for keyboard focus on its label. Until React Aria hydrates, it shows for
 * the browser's own :focus-visible on the hidden input inside, which gives way once React Aria marks the choice focused,
 * as every control's ring does */
export declare const choiceRing = "group-data-focus-visible/choice:outline-2 group-has-focus-visible/choice:group-not-data-focused/choice:outline-2";
export declare const checkboxBox: import("tailwind-variants").TVReturnType<{}, undefined, string[], {
    isFocusVisible: {
        false: string;
        true: string;
    };
}, undefined, import("tailwind-variants").TVReturnType<{}, undefined, "outline-offset-(--focus-ring-offset) outline-ink forced-colors:outline-[Highlight]", {
    isFocusVisible: {
        false: string;
        true: string;
    };
}, undefined, import("tailwind-variants").TVReturnType<{
    isFocusVisible: {
        false: string;
        true: string;
    };
}, undefined, "focus-visible:not-data-focused:outline-2 data-focus-visible:outline-2 data-[show-focus]:outline-2", undefined, undefined, undefined>>>;
/** A checkbox with its label as children. isIndeterminate shows a dash, for a parent of others that are mixed */
export type { CheckboxProps };
export declare function Checkbox(props: CheckboxProps): import("react").JSX.Element;
export interface CheckboxGroupProps extends Omit<AriaCheckboxGroupProps, 'children'>, FieldTextProps {
    children?: ReactNode;
}
/** Checkboxes under one label, sent as one field */
export declare function CheckboxGroup({ label, description, errorMessage, children, ...props }: CheckboxGroupProps): import("react").JSX.Element;
