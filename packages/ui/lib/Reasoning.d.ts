import type { ReactNode } from 'react';
export declare const reasoning: import("tailwind-variants").TVReturnType<{}, {
    base: string;
    header: string;
    pen: string;
    mark: string;
    content: string;
}, undefined, undefined, undefined, undefined>;
export interface ReasoningProps {
    /** Whether the model is still thinking. The heading says Thinking, with a ray running over it and a pen writing
        before it */
    isThinking?: boolean;
    /** The heading once it has thought, Thought it through unless set */
    label?: string;
    /** The heading while it's thinking, Thinking unless set */
    thinkingLabel?: string;
    /** Whether it starts open */
    defaultExpanded?: boolean;
    /** The thinking, as paragraphs */
    children: ReactNode;
    className?: string;
}
/** A model's thinking before a reply, shut under a heading that opens it */
export declare function Reasoning({ isThinking, label, thinkingLabel, defaultExpanded, children, className }: ReasoningProps): import("react").JSX.Element;
