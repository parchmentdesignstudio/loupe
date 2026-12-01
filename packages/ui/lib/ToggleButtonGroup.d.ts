import { type ToggleButtonGroupProps as AriaToggleButtonGroupProps, type ToggleButtonProps } from 'react-aria-components/ToggleButtonGroup';
import type { Size } from './Field.js';
export type { ToggleButtonProps };
export declare const toggleButtonGroup: import("tailwind-variants").TVReturnType<{
    orientation: {
        horizontal: string;
        vertical: string;
    };
    width: {
        hug: string;
        fill: string;
    };
    variant: {
        well: string;
        raised: string;
        ghost: string;
    };
}, undefined, "group/toggle isolate inline-flex gap-(--gap) rounded-(--toggle-button-group-radius) p-(--inset) [--divider:light-dark(color-mix(in_oklab,var(--bleed)_14%,transparent),color-mix(in_oklab,white_10%,transparent))] [--chosen-tint:var(--toggle-button-group-raised-chosen-fill,var(--color-chosen-tint))] [--chosen-edge:light-dark(color-mix(in_oklab,var(--bleed)_16%,transparent),var(--dark-edge))] [--chosen:var(--toggle-button-group-chosen-fill,var(--color-chosen))] [--inset:var(--toggle-button-group-inset)] forced-colors:border forced-colors:border-[ButtonBorder]", undefined, undefined, undefined>;
export declare const toggleButton: import("tailwind-variants").TVReturnType<{
    isInGroup: {
        false: string[];
        true: (string | string[])[];
    };
    variant: {
        well: string;
        raised: string[];
        ghost: string[];
    };
    hasIndicator: {
        false: string;
    };
}, undefined, string[], undefined, undefined, undefined>;
export interface ToggleButtonGroupProps extends AriaToggleButtonGroupProps {
    /** 32px tall, or 28px when small, like a button */
    size?: Size;
    /** Pixels between the buttons */
    gap?: 0 | 1 | 2 | 4;
    /** A hairline between each button and the next, which goes from beside the chosen one */
    hasDividers?: boolean;
    /** Sunk into the page, with the chosen button filled, or raised from it, with the chosen one tinted. Well for one choice and raised for several, by default. Ghost has no track, for a toolbar of ghost buttons, with the chosen one tinted and no dividers */
    variant?: 'well' | 'raised' | 'ghost';
    /** As wide as its buttons, or as wide as it's given, with the buttons sharing it equally */
    width?: 'hug' | 'fill';
}
/** A segmented control: a few toggle buttons side by side. With one choice, the default, one always stays chosen, and in a well a fill slides to it */
export declare function ToggleButtonGroup({ size, selectionMode, disallowEmptySelection, gap, variant, hasDividers, width, ...props }: ToggleButtonGroupProps): import("react").JSX.Element;
/** One button in a ToggleButtonGroup, where it needs an id, or a toggle on its own */
export declare function ToggleButton(props: ToggleButtonProps): import("react").JSX.Element;
