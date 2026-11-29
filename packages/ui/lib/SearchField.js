import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Group } from 'react-aria-components/Group';
import { Button, Input, SearchField as AriaSearchField } from 'react-aria-components/SearchField';
import { boxField, boxLabel, Description, FieldError, Label, readOnly } from './Field.js';
import { Cross, MagnifyingGlass } from './glyphs.js';
import { composeClassName, tv } from './tv.js';
// Sized like a text field, with the glass at its start and the clear button inside, as the combo box has its button.
// The clear button goes while it's empty, so the placeholder has its room, and a placeholder that still doesn't fit
// ends in an ellipsis rather than being cut
const searchField = tv({
    slots: {
        group: ['flex items-center rounded-(--field-radius) bg-(--field-fill,var(--color-raised)) [--bleed:var(--raised-bleed)] pr-1 pl-2.5 shadow-raised [--shadow-raised-color:var(--field-shadow)] outline-offset-2 outline-(color:--field-focus-ring,var(--color-ink)) forced-colors:outline-[Highlight] in-data-[show-focus]:outline-2', readOnly],
        glass: 'size-4 shrink-0 fill-none stroke-current stroke-[1.5] text-muted',
        input: 'min-w-0 flex-1 appearance-none bg-transparent py-(--field-padding-y) pl-1.5 font-(family-name:--typeface-body) text-control text-ellipsis text-(color:--field-text,var(--color-ink)) outline-none placeholder:text-(color:--field-placeholder,var(--color-muted)) [&::-webkit-search-cancel-button]:hidden',
        clear: 'flex shrink-0 cursor-default items-center justify-center rounded-sm p-1 text-muted outline-0 data-[hovered]:bg-bleed/4 data-[pressed]:bg-bleed/12',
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
        isEmpty: {
            true: { clear: 'hidden' },
        },
    },
});
/** A field to search with, and a button that clears it. Escape clears it too, and Enter calls onSubmit */
export function SearchField({ label, description, errorMessage, placeholder, ...props }) {
    return (_jsx(AriaSearchField, { ...props, className: composeClassName(props.className, boxField), children: ({ isEmpty, isInvalid, isDisabled }) => {
            const slots = searchField({ isEmpty, isInvalid, isDisabled });
            return (_jsxs(_Fragment, { children: [label && _jsx(Label, { className: boxLabel, children: label }), _jsxs(Group, { className: (state) => slots.group(state), children: [_jsx(MagnifyingGlass, { className: slots.glass() }), _jsx(Input, { placeholder: placeholder, className: slots.input() }), _jsx(Button, { className: slots.clear(), children: _jsx(Cross, {}) })] }), description && _jsx(Description, { children: description }), _jsx(FieldError, { children: errorMessage })] }));
        } }));
}
