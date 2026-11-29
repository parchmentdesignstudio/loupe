import { type ReactNode } from 'react';
export declare const activityGroup: import("tailwind-variants").TVReturnType<{
    state: {
        working: {};
        done: {};
        failed: {
            mark: string;
        };
        stopped: {};
    };
}, {
    base: string;
    list: string;
    header: string;
    mark: string;
    label: string;
    panel: string;
}, undefined, undefined, undefined, undefined>;
export interface ActivityGroupProps {
    /** Where the run has got to, as for an Activity. While it's working the lines are in view. After, they fold away */
    state?: 'working' | 'done' | 'failed' | 'stopped';
    /** The folded line, saying what came of the run, such as Read 2 guides and drew a view. Say when a step failed or was
        stopped, as the mark alone doesn't */
    label: string;
    /** Whether the folded run starts open */
    defaultExpanded?: boolean;
    /** The Activity lines, two or more */
    children: ReactNode;
    className?: string;
}
/** Activity lines that fold into one once they're done */
export declare function ActivityGroup({ state, label, defaultExpanded, children, className }: ActivityGroupProps): import("react").JSX.Element;
