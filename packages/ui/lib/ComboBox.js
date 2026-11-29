import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Button, ComboBox as AriaComboBox, ComboBoxValue, Input } from 'react-aria-components/ComboBox';
import { Group } from 'react-aria-components/Group';
import { boxField, boxLabel, Description, FieldError, Label, readOnly } from './Field.js';
import { ChevronDown } from './glyphs.js';
import { ListBox } from './ListBox.js';
import { Popover } from './Popover.js';
import { composeClassName, tv } from './tv.js';
// The box rings while focus is anywhere in it, by React Aria's data-focus-within on the group, which is the browser's
// own :focus-within, so it rings before React Aria hydrates too. Invalid and disabled are the field's, which React
// Aria sets on its root: invalid rings red, with a red edge unless it's disabled or read-only, and disabled goes flat
// unless it's read-only, as a text field does. The button's hover gives way to its press
const combo = tv({
    slots: {
        group: [
            'flex items-center rounded-(--field-radius) bg-(--field-fill,var(--color-raised)) [--bleed:var(--raised-bleed)] pr-1 shadow-raised [--shadow-raised-color:var(--field-shadow)] outline-offset-2 outline-(color:--field-focus-ring,var(--color-ink)) forced-colors:outline-[Highlight] in-data-[show-focus]:outline-2',
            readOnly,
            'outline-0 data-focus-within:outline-2 focus-within:outline-2',
            'group-data-invalid/field:outline-danger group-data-invalid/field:group-not-data-disabled/field:not-in-data-readonly:shadow-invalid forced-colors:group-data-invalid/field:outline-1 forced-colors:group-data-invalid/field:outline-[Mark]',
            'group-data-disabled/field:not-in-data-readonly:bg-bleed/12 group-data-disabled/field:not-in-data-readonly:shadow-none',
        ],
        input: 'min-w-0 flex-1 bg-transparent py-(--field-padding-y) pl-(--field-padding-x) font-(family-name:--typeface-body) text-control text-(color:--field-text,var(--color-ink)) outline-none placeholder:text-(color:--field-placeholder,var(--color-muted)) group-data-disabled/field:text-muted forced-colors:group-data-disabled/field:text-[GrayText]',
        button: 'flex shrink-0 cursor-default items-center justify-center rounded-sm p-1 text-muted outline-0 data-hovered:not-data-pressed:bg-bleed/4 hover:enabled:not-data-pressed:bg-bleed/4 data-pressed:bg-bleed/12',
    },
});
const slots = combo();
/** A text field that filters a list of options as you type */
export function ComboBox({ label, description, errorMessage, placeholder, children, ...props }) {
    return (_jsxs(AriaComboBox, { ...props, className: composeClassName(props.className, boxField), children: [label && _jsx(Label, { className: boxLabel, children: label }), _jsxs(Group, { className: slots.group(), children: [_jsx(Input, { placeholder: placeholder, className: slots.input() }), _jsx(Button, { className: slots.button(), children: _jsx(ChevronDown, {}) })] }), props.selectionMode === 'multiple' && _jsx(ComboBoxValue, { className: "font-(family-name:--typeface-body) text-label text-muted" }), description && _jsx(Description, { children: description }), _jsx(FieldError, { children: errorMessage }), _jsx(Popover, { className: "max-w-[max(var(--trigger-width),20rem)] min-w-(--trigger-width)", children: _jsx(ListBox, { children: children }) })] }));
}
