import { createContext, useContext } from 'react';
import { ColorSwatchPicker as AriaColorSwatchPicker, ColorSwatchPickerItem as AriaColorSwatchPickerItem, type ColorSwatchPickerItemProps, type ColorSwatchPickerProps as AriaColorSwatchPickerProps } from 'react-aria-components/ColorSwatchPicker';
import { composeRenderProps } from 'react-aria-components/composeRenderProps';
import { ColorSwatch } from './ColorSwatch.js';
import { composeClassName, focusOutline, tv } from './tv.js';

export type { ColorSwatchPickerItemProps };

export interface ColorSwatchPickerProps extends AriaColorSwatchPickerProps {
	/** Swatches to a row, as a grid that fills its width with squares, as a palette is. Without it they wrap at
	 * --color-swatch-picker-item-size */
	columns?: number;
}

// Whether the picker is a grid of columns, so its swatches fill their cells
const InGrid = createContext(false);

/** A colour picked from a few set ones, each a ColorSwatchPickerItem. Give it an aria-label, or aria-labelledby */
export function ColorSwatchPicker({ columns, ...props }: ColorSwatchPickerProps) {
	return (
		<InGrid.Provider value={columns != null}>
			<AriaColorSwatchPicker
				{...props}
				className={composeClassName(props.className, columns == null ? 'flex flex-wrap gap-(--color-swatch-picker-gap) outline-0' : 'grid gap-(--color-swatch-picker-gap) outline-0')}
				style={columns == null ? props.style : composeRenderProps(props.style, (style) => ({ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`, ...style }))}
			/>
		</InGrid.Provider>
	);
}

// The chosen swatch has a ring drawn over its colour, a paper gap inside an ink line, so keyboard focus rings it further
// out. Chosen, pressed and disabled are React Aria's data attributes
const item = tv({
	extend: focusOutline,
	base: 'shrink-0 cursor-default rounded-(--color-swatch-picker-item-radius) outline-offset-4 outline-ink forced-colors:outline-[Highlight] transition-[scale] duration-fast ease-standard after:absolute after:inset-0 after:rounded-[inherit] after:border-2 after:border-paper after:opacity-0 after:outline-2 after:outline-ink after:transition-opacity after:duration-fast motion-reduce:transition-none motion-reduce:after:transition-none forced-colors:after:outline-[Highlight] data-selected:after:opacity-100 data-pressed:scale-95 data-disabled:grayscale [:where(&)]:relative',
	variants: {
		// Its own size, or in a grid of columns, a square that fills its cell
		isInGrid: {
			false: 'size-(--color-swatch-picker-item-size)',
			true: 'aspect-square w-full',
		},
	},
});

/** One colour in a ColorSwatchPicker, given by color, such as #fbf6ef */
export function ColorSwatchPickerItem(props: ColorSwatchPickerItemProps) {
	const isInGrid = useContext(InGrid);
	return (
		<AriaColorSwatchPickerItem {...props} className={composeRenderProps(props.className, (className) => item({ isInGrid, className }))}>
			<ColorSwatch size="fill" />
		</AriaColorSwatchPickerItem>
	);
}
