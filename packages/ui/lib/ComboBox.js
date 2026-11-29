import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Button, ComboBox as AriaComboBox, ComboBoxValue, Input } from 'react-aria-components/ComboBox';
import { Group } from 'react-aria-components/Group';
import { boxField, boxLabel, Description, FieldError, Label, readOnly } from './Field.js';
import { ChevronDown } from './glyphs.js';
import { ListBox } from './ListBox.js';
import { Popover } from './Popover.js';
import { composeClassName, tv } from './tv.js';
const combo = tv({
    slots: {
        group: ['flex items-center rounded-(--field-radius) bg-(--field-fill,var(--color-raised)) [--bleed:var(--raised-bleed)] pr-1 shadow-raised [--shadow-raised-color:var(--field-shadow)] outline-offset-2 outline-(color:--field-focus-ring,var(--color-ink)) forced-colors:outline-[Highlight] in-data-[show-focus]:outline-2', readOnly],
        input: 'min-w-0 flex-1 bg-transparent py-(--field-padding-y) pl-(--field-padding-x) font-(family-name:--typeface-body) text-control text-(color:--field-text,var(--color-ink)) outline-none placeholder:text-(color:--field-placeholder,var(--color-muted))',
        button: 'flex shrink-0 cursor-default items-center justify-center rounded-sm p-1 text-muted outline-0 data-[hovered]:bg-bleed/4 data-[pressed]:bg-bleed/12',
    },
    variants: {
        isFocusWithin: {
            false: { group: 'outline-0' },
            true: { group: 'outline-2' },
        },
        isInvalid: {
            true: { group: 'outline-danger shadow-invalid forced-colors:outline-1 forced-colors:outline-[Mark]' },
        },
        isDisabled: {
            true: { group: 'bg-bleed/12 shadow-none', input: 'text-muted forced-colors:text-[GrayText]' },
        },
    },
});
/** A text field that filters a list of options as you type */
export function ComboBox({ label, description, errorMessage, placeholder, children, ...props }) {
    return (_jsx(AriaComboBox, { ...props, className: composeClassName(props.className, boxField), children: ({ isInvalid, isDisabled }) => {
            const slots = combo({ isInvalid, isDisabled });
            return (_jsxs(_Fragment, { children: [label && _jsx(Label, { className: boxLabel, children: label }), _jsxs(Group, { className: (state) => slots.group(state), children: [_jsx(Input, { placeholder: placeholder, className: slots.input() }), _jsx(Button, { className: slots.button(), children: _jsx(ChevronDown, {}) })] }), props.selectionMode === 'multiple' && _jsx(ComboBoxValue, { className: "font-(family-name:--typeface-body) text-label text-muted" }), description && _jsx(Description, { children: description }), _jsx(FieldError, { children: errorMessage }), _jsx(Popover, { className: "max-w-[max(var(--trigger-width),20rem)] min-w-(--trigger-width)", children: _jsx(ListBox, { children: children }) })] }));
        } }));
}
