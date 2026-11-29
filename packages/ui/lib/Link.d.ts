import { type LinkProps } from 'react-aria-components/Link';
export declare const link: import("tailwind-variants").TVReturnType<{}, undefined, string[], {
    isFocusVisible: {
        true: string;
    };
}, undefined, import("tailwind-variants").TVReturnType<{
    isFocusVisible: {
        true: string;
    };
}, undefined, "outline-0 outline-offset-2 outline-ink forced-colors:outline-[Highlight] focus-visible:not-data-focused:outline-2 data-focus-visible:outline-2 data-[show-focus]:outline-2", undefined, undefined, undefined>>;
export type { LinkProps };
/** A link to another page, or a place on this one. aria-current="page" marks the page you’re on */
export declare function Link(props: LinkProps): import("react").JSX.Element;
