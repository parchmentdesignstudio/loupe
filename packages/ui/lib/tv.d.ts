export declare const tv: import("tailwind-variants/lite").TVLite;
/**
 * When the focus ring shows, without where it sits or its colour, for a ring that sets its own, such as a table
 * cell's, which sits inside it. focusRing is this with the usual ones
 */
export declare const focusOutline: import("tailwind-variants/lite").TVReturnType<{
    isFocusVisible: {
        false: string;
        true: string;
    };
}, undefined, "focus-visible:not-data-focused:outline-2 data-focus-visible:outline-2 data-[show-focus]:outline-2", undefined, undefined, undefined>;
/**
 * The focus ring every control shares, shown for keyboard focus only, where React Aria sets data-focus-visible. Until
 * it hydrates, the browser's own :focus-visible shows it instead. That gives way once React Aria marks the control
 * data-focused, as React Aria judges by the last interaction anywhere on the page and the browser by its own rules, so
 * the two can differ, such as for focus moved by a script. Set data-show-focus on a control to show its ring without
 * focus, as a preview or a screenshot needs. Where the ring is on something inside, such as a checkbox's box or a
 * field, that shows it. isFocusVisible is for a site's own component that hands React Aria's state to it, and is
 * false unless it's given. It sits --focus-ring-offset outside the control
 */
export declare const focusRing: import("tailwind-variants/lite").TVReturnType<{}, undefined, "outline-offset-(--focus-ring-offset) outline-ink forced-colors:outline-[Highlight]", {
    isFocusVisible: {
        false: string;
        true: string;
    };
}, undefined, import("tailwind-variants/lite").TVReturnType<{
    isFocusVisible: {
        false: string;
        true: string;
    };
}, undefined, "focus-visible:not-data-focused:outline-2 data-focus-visible:outline-2 data-[show-focus]:outline-2", undefined, undefined, undefined>>;
/**
 * A className prop, a string or a function of React Aria's render props, added to a component's own classes. It's
 * joined rather than merged, so a class that sets what one of the component's own sets doesn't replace it: restyle a
 * component with its tokens, such as --button-radius
 */
export declare function composeClassName<T>(className: string | ((values: T) => string) | undefined, own: string): string | ((values: T) => string);
