import { type LinkProps as AriaLinkProps } from 'react-aria-components/Link';
export declare const link: import("tailwind-variants").TVReturnType<{
    variant: {
        underline: string[];
        plain: string;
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
export interface LinkProps extends AriaLinkProps {
    /** Underlined, as in a sentence, or plain, where it's plainly a link without, such as a site's logo. Underlined unless set */
    variant?: 'underline' | 'plain';
}
/** A link to another page, or a place on this one. aria-current="page" marks the page you’re on */
export declare function Link({ variant, ...props }: LinkProps): import("react").JSX.Element;
