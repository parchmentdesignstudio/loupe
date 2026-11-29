/**
 * A ref and a data-arriving attribute for something that plays an arrival, which the arrive: variant reads, so what's
 * inside it doesn't play its own as well. It's taken off after two frames, once the arrival has started, so what's
 * added inside it later arrives as usual. React leaves it off, as the attribute it renders never changes
 */
export declare function useArriving<T extends Element>(): {
    readonly ref: import("react").RefObject<T | null>;
    readonly 'data-arriving': '';
};
