import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { createContext, useContext } from 'react';
import { composeRenderProps } from 'react-aria-components/composeRenderProps';
import { Menu as AriaMenu, MenuItem as AriaMenuItem, MenuSection as AriaMenuSection, Separator, SubmenuTrigger as AriaSubmenuTrigger } from 'react-aria-components/Menu';
import { Check, ChevronRight } from './glyphs.js';
import { KeyboardVariantContext } from './Keyboard.js';
import { option, section, truncateText } from './ListBox.js';
import { Popover } from './Popover.js';
import { composeClassName, tv } from './tv.js';
export { MenuTrigger } from 'react-aria-components/Menu';
// Marks a Menu opened by SubmenuTrigger so its Popover sits flush against the parent menu rather than 8px away
const IsSubmenuContext = createContext(false);
export function SubmenuTrigger(props) {
    return (_jsx(IsSubmenuContext.Provider, { value: true, children: _jsx(AriaSubmenuTrigger, { ...props }) }));
}
/** A menu of actions, opened by the Button beside it in a MenuTrigger */
export function Menu({ placement, ...props }) {
    const isSubmenu = useContext(IsSubmenuContext);
    return (_jsx(Popover, { placement: placement, offset: isSubmenu ? -2 : undefined, crossOffset: isSubmenu ? -4 : undefined, className: "min-w-52", children: _jsx(AriaMenu, { ...props, className: composeClassName(props.className, 'max-h-[inherit] overflow-auto p-(--option-list-padding) outline-0') }) }));
}
const menuItem = tv({
    base: option,
    variants: {
        variant: {
            default: 'text-(color:--option-text,var(--color-ink))',
            danger: 'text-danger',
        },
    },
    defaultVariants: { variant: 'default' },
});
export function MenuItem({ variant, ...props }) {
    const textValue = props.textValue ?? (typeof props.children === 'string' ? props.children : undefined);
    return (_jsx(AriaMenuItem, { ...props, textValue: textValue, className: composeRenderProps(props.className, (className) => menuItem({ variant, className })), children: composeRenderProps(props.children, (children, { selectionMode, isSelected, hasSubmenu }) => (_jsxs(_Fragment, { children: [_jsx(KeyboardVariantContext.Provider, { value: "plain", children: _jsx("span", { className: "flex min-w-0 flex-1 items-center gap-2 group-data-[selected]:font-(--option-selected-font-weight) [&>kbd]:ms-auto [&>kbd]:shrink-0 [&>kbd]:ps-4", children: truncateText(children) }) }), selectionMode !== 'none' && isSelected && _jsx(Check, {}), hasSubmenu && _jsx(ChevronRight, { className: "size-4 shrink-0 fill-none stroke-current stroke-[1.5] text-muted" })] }))) }));
}
/** Menu items grouped under a Header, which goes first inside it */
export function MenuSection(props) {
    return _jsx(AriaMenuSection, { ...props, className: section({ className: props.className }) });
}
export function MenuSeparator(props) {
    return _jsx(Separator, { ...props, className: ['mx-3 my-1.5 border-b border-bleed/8', props.className].filter(Boolean).join(' ') });
}
