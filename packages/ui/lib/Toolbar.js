import { jsx as _jsx } from "react/jsx-runtime";
import { composeRenderProps } from 'react-aria-components/composeRenderProps';
import { SeparatorContext } from 'react-aria-components/Separator';
import { Toolbar as AriaToolbar } from 'react-aria-components/Toolbar';
import { tv } from './tv.js';
const toolbar = tv({
    base: 'flex items-center gap-(--toolbar-gap)',
    variants: {
        orientation: {
            horizontal: 'flex-wrap',
            vertical: 'flex-col',
        },
    },
});
/** Controls in a row, such as an editor's tools: one Tab stop, with the arrow keys between them. Give it an aria-label */
export function Toolbar(props) {
    // A Separator runs across the toolbar: upright in a row, flat in a column
    const across = props.orientation === 'vertical' ? 'horizontal' : 'vertical';
    return (_jsx(SeparatorContext.Provider, { value: { orientation: across }, children: _jsx(AriaToolbar, { ...props, className: composeRenderProps(props.className, (className) => toolbar({ orientation: props.orientation ?? 'horizontal', className })) }) }));
}
