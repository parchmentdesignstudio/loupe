import { type ReactNode } from 'react';
import { type DropZoneProps as AriaDropZoneProps } from 'react-aria-components/DropZone';
import { type FileTriggerProps } from 'react-aria-components/FileTrigger';
export { type FileTriggerProps } from 'react-aria-components/FileTrigger';
export { isFileDropItem } from 'react-aria-components/useDrop';
/** Opens the file picker from the Button inside it. In a DropZone, it takes the zone's acceptedFileTypes unless given its own */
export declare function FileTrigger(props: FileTriggerProps): import("react").JSX.Element;
export declare const dropZone: import("tailwind-variants").TVReturnType<{
    variant: {
        dashed: string[];
        quiet: string;
    };
}, undefined, "has-[>span:first-child>button:focus-visible]:not-data-focused:outline-2 data-disabled:text-muted [:where(&)]:relative", {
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
export interface DropZoneProps extends AriaDropZoneProps {
    /** Dashed, a box that says it takes files, or quiet, for a panel or canvas that shows it's taking them only as they're dragged over */
    variant?: 'dashed' | 'quiet';
    /** What to drop here, shown in the zone and read out for its drop button. A quiet zone takes an aria-label instead */
    label?: ReactNode;
    /** The types it takes, as an input's accept has them: image/png, image/* or .pdf. A drag of anything else isn't
     * taken, and a FileTrigger inside offers only these */
    acceptedFileTypes?: string[];
}
/** Somewhere to drop files, or paste them from its drop button. A FileTrigger inside offers the file picker too */
export declare function DropZone({ variant, label, acceptedFileTypes, ...props }: DropZoneProps): import("react").JSX.Element;
