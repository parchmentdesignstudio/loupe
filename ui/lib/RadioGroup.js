import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { composeRenderProps } from 'react-aria-components/composeRenderProps';
import { Radio as AriaRadio, RadioGroup as AriaRadioGroup } from 'react-aria-components/RadioGroup';
import { choice } from './Checkbox.js';
import { Description, FieldError, Label } from './Field.js';
import { composeClassName, focusRing, tv } from './tv.js';
// White whether chosen or not, as a checkbox is, with an ink dot that grows in when it's chosen
const dot = tv({
    slots: {
        base: 'my-[calc((1lh-1rem)/2)] flex size-4 shrink-0 items-center justify-center rounded-full bg-(--radio-fill,var(--color-raised)) shadow-raised [--shadow-raised-color:var(--radio-shadow)] transition-[scale] duration-fast ease-standard forced-colors:border forced-colors:border-[ButtonText] motion-reduce:transition-none [[data-show-focus]>&]:outline-2',
        mark: 'size-1.5 rounded-full bg-(--radio-dot,var(--color-ink)) transition-[scale] forced-colors:bg-[ButtonText] motion-reduce:transition-none',
    },
    variants: {
        isSelected: {
            false: { mark: 'scale-0 duration-100 ease-exit' },
            true: { mark: 'scale-100 duration-200 ease-standard' },
        },
        isPressed: {
            true: { base: 'scale-(--radio-press-scale)' },
        },
        isInvalid: {
            true: { base: 'shadow-invalid forced-colors:border-[Mark]', mark: 'bg-danger forced-colors:bg-[Mark]' },
        },
        isDisabled: {
            true: { base: 'bg-bleed/12 shadow-none forced-colors:border-[GrayText]', mark: 'bg-muted forced-colors:bg-[GrayText]' },
        },
    },
});
export function Radio(props) {
    return (_jsx(AriaRadio, { ...props, className: composeRenderProps(props.className, (className, state) => choice({ ...state, className })), children: composeRenderProps(props.children, (children, state) => {
            const styles = dot(state);
            return (_jsxs(_Fragment, { children: [_jsx("span", { className: styles.base({ className: focusRing({ isFocusVisible: state.isFocusVisible }) }), children: _jsx("span", { className: styles.mark() }) }), children] }));
        }) }));
}
/** Options where only one can be chosen. Set orientation to horizontal to lay them in a row */
export function RadioGroup({ label, description, errorMessage, children, ...props }) {
    return (_jsxs(AriaRadioGroup, { ...props, className: composeClassName(props.className, 'group flex flex-col gap-1.5'), children: [label && _jsx(Label, { children: label }), _jsx("div", { className: "flex flex-col group-data-[orientation=horizontal]:flex-row group-data-[orientation=horizontal]:flex-wrap group-data-[orientation=horizontal]:gap-x-6", children: children }), description && _jsx(Description, { children: description }), _jsx(FieldError, { children: errorMessage })] }));
}
