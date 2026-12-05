import { jsx as _jsx } from "react/jsx-runtime";
import { ColorArea as AriaColorArea } from 'react-aria-components/ColorArea';
import { composeRenderProps } from 'react-aria-components/composeRenderProps';
import { ColorThumb } from './ColorThumb.js';
import { tv } from './tv.js';
// Grey by the data-disabled React Aria sets on it. It fills the width it's given, at no weight, as how big it is is the
// page's: a className that sizes it wins
const colorArea = tv({
    base: 'aspect-square shrink-0 rounded-(--color-area-radius) inset-ring inset-ring-bleed/12 data-disabled:grayscale [:where(&)]:w-full',
});
/** Two channels of a colour at once, such as saturation across and brightness up, picked by dragging its thumb or with the arrow keys */
export function ColorArea(props) {
    return (_jsx(AriaColorArea, { ...props, className: composeRenderProps(props.className, (className) => colorArea({ className })), children: _jsx(ColorThumb, {}) }));
}
