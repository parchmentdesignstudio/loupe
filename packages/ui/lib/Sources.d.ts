import { type ReactNode } from 'react';
export declare const sources: import("tailwind-variants").TVReturnType<{
    isExpanded: {
        false: {
            base: string;
        };
        true: {
            base: string;
        };
    };
}, {
    base: string;
    item: string;
}, undefined, undefined, undefined, undefined>;
/** How many sources fit on one line beside a chip for the rest, at least one, which is cut short if it must be */
export declare function sourcesThatFit(widths: number[], more: number, gap: number, room: number): number;
export interface SourcesProps {
    /** Names the list for a screen reader, Sources unless set */
    'aria-label'?: string;
    /** The most to show before a chip for the rest. However many it's set to, it shows only what fits on one line */
    maxVisible?: number;
    /** What a screen reader hears for the chip for the rest, from how many it shows */
    moreLabel?: (count: number) => string;
    /** What a screen reader hears after a source on another site, (opens in a new tab) unless set */
    newTabLabel?: string;
    /** A Source for each page or site the reply drew on, most relied on first */
    children: ReactNode;
    className?: string;
}
/** The pages and sites a reply drew on, as a row of small links under it */
export declare function Sources({ 'aria-label': label, maxVisible, moreLabel, newTabLabel, children, className }: SourcesProps): import("react").JSX.Element;
export interface SourceProps {
    /** Where it is: a page's path, or another site's address */
    href: string;
    /** The page or site's name, short, as it's on one line */
    children: string;
    /** Before the name, such as a company's logo or an Icon, at 14px */
    icon?: ReactNode;
    /** Opens in a new tab, with an arrow after its name. On for an address starting with http unless set */
    isExternal?: boolean;
    className?: string;
}
/** A page or site a reply drew on, as a link in Sources */
export declare function Source({ href, children, icon, isExternal, className }: SourceProps): import("react").JSX.Element;
