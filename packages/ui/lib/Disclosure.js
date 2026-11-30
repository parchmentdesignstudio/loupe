import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { createContext, useContext } from 'react';
import { Button, Disclosure as AriaDisclosure, DisclosurePanel as AriaDisclosurePanel, Heading } from 'react-aria-components/Disclosure';
import { DisclosureGroup as AriaDisclosureGroup } from 'react-aria-components/DisclosureGroup';
import { ChevronDown, TriangleDown } from './glyphs.js';
import { composeClassName, focusRing, tv } from './tv.js';
// A group hands its size to each disclosure in it, and a disclosure to its header and panel
const SizeContext = createContext('medium');
// The trigger is a group, so the chevron or triangle in it answers to its states: React Aria's data-hovered, with the
// browser's own :hover standing in until it hydrates on a trigger that isn't disabled, and the aria-expanded React Aria
// gives it, which the server's HTML has too
const trigger = tv({
    extend: focusRing,
    base: 'group/trigger flex w-full cursor-default items-center rounded-sm text-left font-(family-name:--typeface-body) font-(--disclosure-header-font-weight) in-data-[show-focus]:outline-2 data-disabled:text-muted',
    variants: {
        size: {
            medium: 'justify-between gap-4 py-(--disclosure-header-padding-y) text-base',
            // The chevron follows the title, so it stays put when a wider panel opens
            small: 'justify-start py-(--disclosure-header-small-padding-y)',
        },
        // Quiet is a line among others, smaller and muted, as a step in a reply is, with its own gap to the triangle
        variant: {
            default: 'text-ink',
            quiet: 'text-muted',
        },
    },
    compoundVariants: [
        { size: 'small', variant: 'default', class: 'gap-1.5 text-body' },
        { size: 'small', variant: 'quiet', class: 'text-label' },
    ],
    defaultVariants: { variant: 'default' },
});
const hovered = 'group-data-hovered/trigger:text-ink group-hover/trigger:group-not-data-disabled/trigger:text-ink';
const chevron = ['size-4 shrink-0 fill-none stroke-current stroke-[1.5] text-muted transition-transform duration-base ease-move motion-reduce:transition-none group-aria-expanded/trigger:rotate-180', hovered].join(' ');
// The triangle, as a navigation tree's folder has, drawn at 12px so it sits quietly by the words. It points along the
// line while shut and turns down to open
const triangle = ['size-3 shrink-0 fill-current text-muted transition-transform duration-fast ease-move motion-reduce:transition-none group-not-aria-expanded/trigger:-rotate-90 rtl:group-not-aria-expanded/trigger:rotate-90', hovered].join(' ');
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
export function DisclosureHeader({ children, level, indicator = 'chevron', variant, className }) {
    const size = useContext(SizeContext);
    return (_jsx(Heading, { level: level, children: _jsxs(Button, { slot: "trigger", className: trigger({ size, variant, className }), children: [children, indicator === 'triangle' ? _jsx(TriangleDown, { className: triangle }) : _jsx(ChevronDown, { className: chevron })] }) }));
}
/** What a disclosure shows when it's open. A closed panel stays in the page, hidden until found */
export function DisclosurePanel({ children, ...props }) {
    const slots = panel({ size: useContext(SizeContext) });
    return (_jsx(AriaDisclosurePanel, { ...props, className: composeClassName(props.className, slots.base()), children: _jsx("div", { className: slots.content(), children: children }) }));
}
