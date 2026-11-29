import { ColorSwatchPicker as AriaColorSwatchPicker, ColorSwatchPickerItem as AriaColorSwatchPickerItem, type ColorSwatchPickerItemProps, type ColorSwatchPickerProps } from 'react-aria-components/ColorSwatchPicker';
import { composeRenderProps } from 'react-aria-components/composeRenderProps';
import { ColorSwatch } from './ColorSwatch.js';
import { composeClassName, focusRing, tv } from './tv.js';

export type { ColorSwatchPickerItemProps, ColorSwatchPickerProps };

/** A colour picked from a few set ones, each a ColorSwatchPickerItem. Give it an aria-label, or aria-labelledby */
export function ColorSwatchPicker(props: ColorSwatchPickerProps) {
	return <AriaColorSwatchPicker {...props} className={composeClassName(props.className, 'flex flex-wrap gap-2 outline-0')} />;
}

// The chosen swatch has a ring drawn over its colour, a paper gap inside an ink line, so keyboard focus rings it further out
const item = tv({
	extend: focusRing,
	base: 'relative size-8 shrink-0 cursor-default rounded-(--color-swatch-picker-item-radius) outline-offset-4 transition-[scale] duration-fast ease-standard after:absolute after:inset-0 after:rounded-[inherit] after:border-2 after:border-paper after:opacity-0 after:outline-2 after:outline-ink after:transition-opacity after:duration-fast motion-reduce:transition-none motion-reduce:after:transition-none forced-colors:after:outline-[Highlight]',
	variants: {
		isSelected: {
			true: 'after:opacity-100',
		},
		isPressed: {
			true: 'scale-95',
		},
		isDisabled: {
			true: 'grayscale',
		},
	},
});

/** One colour in a ColorSwatchPicker, given by color, such as #fbf6ef */
export function ColorSwatchPickerItem(props: ColorSwatchPickerItemProps) {
	return (
		<AriaColorSwatchPickerItem {...props} className={composeRenderProps(props.className, (className, state) => item({ ...state, className }))}>
			<ColorSwatch className="size-full rounded-[inherit]" />
		</AriaColorSwatchPickerItem>
	);
}
