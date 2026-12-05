import { type ColorSwatchPickerItemProps, type ColorSwatchPickerProps as AriaColorSwatchPickerProps } from 'react-aria-components/ColorSwatchPicker';
export type { ColorSwatchPickerItemProps };
export interface ColorSwatchPickerProps extends AriaColorSwatchPickerProps {
    /** Swatches to a row, as a grid that fills its width with squares, as a palette is. Without it they wrap at
     * --color-swatch-picker-item-size */
    columns?: number;
}
/** A colour picked from a few set ones, each a ColorSwatchPickerItem. Give it an aria-label, or aria-labelledby */
export declare function ColorSwatchPicker({ columns, ...props }: ColorSwatchPickerProps): import("react").JSX.Element;
/** One colour in a ColorSwatchPicker, given by color, such as #fbf6ef */
export declare function ColorSwatchPickerItem(props: ColorSwatchPickerItemProps): import("react").JSX.Element;
