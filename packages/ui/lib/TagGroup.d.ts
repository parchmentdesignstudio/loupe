import type { ReactNode } from 'react';
import { type TagGroupProps as AriaTagGroupProps, type TagListProps, type TagProps } from 'react-aria-components/TagGroup';
import { type FieldTextProps } from './Field.js';
export type { TagProps };
export interface TagGroupProps<T extends object> extends Omit<AriaTagGroupProps, 'children'>, Pick<TagListProps<T>, 'items' | 'children' | 'renderEmptyState'>, Omit<FieldTextProps, 'errorMessage'> {
    /** Shown under the tags, as a tag group isn't validated like a field */
    errorMessage?: ReactNode;
}
/** Tags under one label. selectionMode lets them be chosen, and onRemove gives each a remove button */
export declare function TagGroup<T extends object>({ label, description, errorMessage, items, children, renderEmptyState, ...props }: TagGroupProps<T>): import("react").JSX.Element;
export declare const tag: import("tailwind-variants").TVReturnType<{}, undefined, string[], {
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
/** A tag with its text as children. In a group with onRemove, it ends with a button to remove it */
export declare function Tag(props: TagProps): import("react").JSX.Element;
