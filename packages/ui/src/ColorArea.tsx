import { ColorArea as AriaColorArea, type ColorAreaProps } from 'react-aria-components/ColorArea';
import { composeRenderProps } from 'react-aria-components/composeRenderProps';
import { ColorThumb } from './ColorThumb.js';
import { tv } from './tv.js';

export type { ColorAreaProps };

// Grey by the data-disabled React Aria sets on it. It fills the width it's given, at no weight, as how big it is is the
// page's: a className that sizes it wins
const colorArea = tv({
	base: 'aspect-square shrink-0 rounded-(--color-area-radius) inset-ring inset-ring-bleed/12 data-disabled:grayscale [:where(&)]:w-full',
});

/** Two channels of a colour at once, such as saturation across and brightness up, picked by dragging its thumb or with the arrow keys */
export function ColorArea(props: ColorAreaProps) {
	return (
		<AriaColorArea {...props} className={composeRenderProps(props.className, (className) => colorArea({ className }))}>
			<ColorThumb />
		</AriaColorArea>
	);
}
