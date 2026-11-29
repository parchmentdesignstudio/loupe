import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { createContext, useContext } from 'react';
import { Button, Disclosure as AriaDisclosure, DisclosurePanel as AriaDisclosurePanel, DisclosureStateContext, Heading } from 'react-aria-components/Disclosure';
import { DisclosureGroup as AriaDisclosureGroup } from 'react-aria-components/DisclosureGroup';
import { ChevronDown, TriangleDown } from './glyphs.js';
import { composeClassName, focusRing, tv } from './tv.js';
// A group hands its size to each disclosure in it, and a disclosure to its header and panel
const SizeContext = createContext('medium');
const trigger = tv({
    extend: focusRing,
    base: 'flex w-full cursor-default items-center justify-between gap-4 rounded-sm text-left font-(family-name:--typeface-body) font-(--disclosure-header-font-weight) text-ink in-data-[show-focus]:outline-2',
    variants: {
        size: {
            medium: 'py-(--disclosure-header-padding-y) text-base',
            // The chevron follows the title, so it stays put when a wider panel opens
            small: 'justify-start gap-1.5 py-(--disclosure-header-small-padding-y) text-body',
        },
        isDisabled: {
            true: 'text-muted',
        },
    },
});
const chevron = tv({
    base: 'size-4 shrink-0 fill-none stroke-current stroke-[1.5] text-muted transition-transform duration-base ease-move motion-reduce:transition-none',
    variants: {
        isHovered: {
            true: 'text-ink',
        },
        isExpanded: {
            true: 'rotate-180',
        },
    },
});
// The triangle, as a navigation tree's folder has, drawn at 12px so it sits quietly by the words. It points along the
// line while shut and turns down to open
const triangle = tv({
    base: 'size-3 shrink-0 fill-current text-muted transition-transform duration-fast ease-move motion-reduce:transition-none',
    variants: {
        isHovered: {
            true: 'text-ink',
        },
        isExpanded: {
            false: '-rotate-90 rtl:rotate-90',
        },
    },
});
// React Aria sets --disclosure-panel-height as the panel opens and closes, so the height transitions. The padding sits
// inside, so it closes to nothing
const panel = tv({
    slots: {
        base: 'h-(--disclosure-panel-height) overflow-clip transition-[height] duration-base ease-move motion-reduce:transition-none',
        content: '',
    },
    variants: {
        size: {
            medium: { content: 'pb-(--disclosure-panel-padding-bottom)' },
            small: { content: '' },
        },
    },
});
/** Disclosures that open one at a time, unless allowsMultipleExpanded */
export function DisclosureGroup({ size = 'medium', ...props }) {
    return (_jsx(SizeContext.Provider, { value: size, children: _jsx(AriaDisclosureGroup, { ...props, className: composeClassName(props.className, size === 'medium' ? 'flex flex-col divide-y divide-bleed/8' : 'flex flex-col') }) }));
}
/** A DisclosureHeader that shows or hides the DisclosurePanel under it */
export function Disclosure({ size, ...props }) {
    const groupSize = useContext(SizeContext);
    return (_jsx(SizeContext.Provider, { value: size ?? groupSize, children: _jsx(AriaDisclosure, { ...props }) }));
}
/** A heading whose button opens and closes its disclosure, with a chevron or triangle that turns as it does */
export function DisclosureHeader({ children, level, indicator = 'chevron', className }) {
    const size = useContext(SizeContext);
    const isExpanded = useContext(DisclosureStateContext)?.isExpanded ?? false;
    return (_jsx(Heading, { level: level, children: _jsx(Button, { slot: "trigger", className: (state) => trigger({ ...state, size, className }), children: ({ isHovered }) => (_jsxs(_Fragment, { children: [children, indicator === 'triangle' ? _jsx(TriangleDown, { className: triangle({ isHovered, isExpanded }) }) : _jsx(ChevronDown, { className: chevron({ isHovered, isExpanded }) })] })) }) }));
}
/** What a disclosure shows when it's open. A closed panel stays in the page, hidden until found */
export function DisclosurePanel({ children, ...props }) {
    const slots = panel({ size: useContext(SizeContext) });
    return (_jsx(AriaDisclosurePanel, { ...props, className: composeClassName(props.className, slots.base()), children: _jsx("div", { className: slots.content(), children: children }) }));
}
