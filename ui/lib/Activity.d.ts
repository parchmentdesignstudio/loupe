export declare const activity: import("tailwind-variants").TVReturnType<{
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
    mark: string;
    label: string;
}, undefined, undefined, undefined, undefined>;
export interface ActivityProps {
    /** Where it's got to. working while it's under way, done once it has, failed when it went wrong, and stopped when it
        was turned down or cancelled before it ran */
    state?: 'working' | 'done' | 'failed' | 'stopped';
    /** What it's doing, or did, in a few words on one line, such as Reading the forms guide. For failed or stopped, say
        so in the words too, as the cross alone doesn't */
    children: string;
    className?: string;
}
/** One thing an assistant did on the way to a reply, such as a tool it called, as a line saying what and how it went */
export declare function Activity({ state, children, className }: ActivityProps): import("react").JSX.Element;
