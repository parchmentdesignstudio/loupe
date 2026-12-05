import { type ReactNode } from 'react';
import type { PressEvent } from 'react-aria-components/Button';
export declare const suggestions: import("tailwind-variants").TVReturnType<{
    variant: {
        starter: string;
        quiet: string;
        'follow-up': string;
    };
}, undefined, "flex flex-col *:motion-safe:arrive:opacity-0 *:nth-2:[transition-delay:0ms,0ms,40ms] *:nth-3:[transition-delay:0ms,0ms,80ms] *:nth-4:[transition-delay:0ms,0ms,120ms] *:nth-5:[transition-delay:0ms,0ms,160ms]", undefined, undefined, undefined>;
type Variant = 'starter' | 'quiet' | 'follow-up';
export interface SuggestionsProps {
    /** Names the group for a screen reader, such as Suggested questions */
    'aria-label': string;
    /** Starter rows are raised, for what to ask first. Quiet ones are plain rows with icons, for a list under a greeting.
        Follow-ups are plain and muted, for after a reply, each hung off it by an arrow */
    variant?: Variant;
    children: ReactNode;
    className?: string;
}
/** Questions to ask, each a Suggestion to press: what to start with, or what to follow a reply with */
export declare function Suggestions({ variant, children, className, ...props }: SuggestionsProps): import("react").JSX.Element;
export interface SuggestionProps {
    /** The question. When it changes, a ray crosses it */
    children: string;
    /** Before the question, such as an Icon in a colour of its own, to tell the questions apart at a glance. A follow-up
        has an arrow there unless this is set */
    icon?: ReactNode;
    onPress?: (event: PressEvent) => void;
    isDisabled?: boolean;
    className?: string;
}
/** A question in Suggestions, which asks it when pressed */
export declare function Suggestion({ children, icon, onPress, isDisabled, className }: SuggestionProps): import("react").JSX.Element;
export {};
