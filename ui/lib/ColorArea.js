import { jsx as _jsx } from "react/jsx-runtime";
import { ColorArea as AriaColorArea } from 'react-aria-components/ColorArea';
import { composeRenderProps } from 'react-aria-components/composeRenderProps';
import { ColorThumb } from './ColorThumb.js';
import { tv } from './tv.js';
const colorArea = tv({
    base: 'aspect-square w-full shrink-0 rounded-(--color-area-radius) inset-ring inset-ring-bleed/12',
    variants: {
        isDisabled: {
            true: 'grayscale',
        },
    },
});
/** Two channels of a colour at once, such as saturation across and brightness up, picked by dragging its thumb or with the arrow keys */
export function ColorArea(props) {
    return (_jsx(AriaColorArea, { ...props, className: composeRenderProps(props.className, (className, state) => colorArea({ ...state, className })), children: _jsx(ColorThumb, {}) }));
}
