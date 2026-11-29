import type { ReactNode } from 'react';
import { type ComboBoxProps as AriaComboBoxProps } from 'react-aria-components/ComboBox';
import { type FieldTextProps } from './Field.js';
export interface ComboBoxProps<T extends object, M extends 'single' | 'multiple' = 'single'> extends Omit<AriaComboBoxProps<T, M>, 'children'>, FieldTextProps {
    placeholder?: string;
    /** ListBoxItems, or a function that makes one from each of items or defaultItems */
    children: ReactNode | ((item: T) => ReactNode);
}
/** A text field that filters a list of options as you type */
export declare function ComboBox<T extends object, M extends 'single' | 'multiple' = 'single'>({ label, description, errorMessage, placeholder, children, ...props }: ComboBoxProps<T, M>): import("react").JSX.Element;
