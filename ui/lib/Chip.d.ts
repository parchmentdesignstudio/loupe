import { type ButtonProps as AriaButtonProps } from 'react-aria-components/Button';
import { type GroupProps } from 'react-aria-components/Group';
export declare const chip: import("tailwind-variants").TVReturnType<{
    variant: {
        raised: string;
        outline: string;
        dashed: string;
    };
    size: {
        small: string;
        medium: string;
        large: string;
    };
}, undefined, string[], {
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
export interface ChipProps extends AriaButtonProps {
    /** Small is 20px tall and medium 24px, for a value in a table or a line of text. Large, 32px, is a reply to tap */
    size?: 'small' | 'medium' | 'large';
    /** Raised unless set. Outline has only a hairline edge with no shadow; dashed is for a chip that’s off, to press to put back */
    variant?: 'raised' | 'outline' | 'dashed';
}
export type ChipGroupProps = GroupProps;
/** A suggestion to tap, such as a reply in the chat. Several sit in a ChipGroup */
export declare function Chip({ size, variant, children, ...props }: ChipProps): import("react").JSX.Element;
/** Chips that go together, under a name for screen readers: give it an aria-label, or aria-labelledby */
export declare function ChipGroup(props: ChipGroupProps): import("react").JSX.Element;
