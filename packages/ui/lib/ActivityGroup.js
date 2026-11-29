import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { useArriving } from './arriving.js';
import { Disclosure, DisclosureHeader, DisclosurePanel } from './Disclosure.js';
import { Check, Cross } from './glyphs.js';
import { tv } from './tv.js';
// A run of Activity lines, such as three lookups and a drawing, which would push the answer down. While they're under
// way they're all in view, so it's clear what's happening. Once they're done they fold into one line saying what came
// of them, which opens to the lines, set in from a rule as Reasoning is. It opens by a triangle, as the navigation's
// folders do, which is quieter than a chevron among the reply's lines. The line is marked as an Activity is, so a
// failed run still reads as one
export const activityGroup = tv({
    slots: {
        base: 'transition-[opacity,translate] duration-base ease-standard motion-reduce:transition-none arrive:translate-y-1 arrive:opacity-0',
        list: 'flex flex-col gap-(--activity-group-gap)',
        // The triangle sits closer to the words than the mark does, so the mark makes up the rest of its own space
        // It fades in as the run finishes and the lines fold under it, its mark with it
        header: 'gap-(--activity-group-triangle-gap) text-label text-muted transition-opacity duration-base ease-standard motion-reduce:transition-none arrive:opacity-0',
        mark: 'me-[calc(var(--activity-gap)-var(--activity-group-triangle-gap))] size-4 shrink-0 fill-none stroke-current stroke-[1.5]',
        label: 'min-w-0 truncate',
        // The rule runs down from the middle of the mark above it: half its 16px, less half the rule's 1px. It's drawn
        // rather than a border, so it starts and stops where the marks' strokes do, 3.75px in from the top and bottom of
        // their 16px, as Reasoning's stops at its words. The indent takes the rule's 1px, as a border's would
        panel: 'relative ms-[7.5px] flex flex-col gap-(--activity-group-gap) ps-[calc(var(--activity-group-indent)+1px)] pt-(--activity-group-padding-top) before:absolute before:start-0 before:top-[calc(var(--activity-group-padding-top)+3.75px)] before:bottom-[3.75px] before:border-s before:border-bleed/12',
    },
    variants: {
        state: {
            working: {},
            done: {},
            failed: { mark: 'text-danger' },
            stopped: {},
        },
    },
});
/** Activity lines that fold into one once they're done */
export function ActivityGroup({ state = 'done', label, defaultExpanded = false, children, className }) {
    const { base, list, header, mark, label: words, panel } = activityGroup({ state });
    const isWorking = state === 'working';
    const arriving = useArriving();
    const [isExpanded, setExpanded] = useState(defaultExpanded);
    // One disclosure throughout, held open with no header while it's working, so as the run finishes its lines fold
    // away rather than being swapped out. They fold as they were, rather than jumping in under the rule as they go, and
    // take the rule when they're next opened
    const [isPlain, setPlain] = useState(isWorking);
    if (isWorking && !isPlain)
        setPlain(true);
    if (!isWorking && isPlain && isExpanded)
        setPlain(false);
    return (_jsxs(Disclosure, { ...arriving, size: "small", isExpanded: isWorking || isExpanded, onExpandedChange: (next) => {
            setExpanded(next);
            if (next)
                setPlain(false);
        }, className: base({ className }), children: [!isWorking && (_jsxs(DisclosureHeader, { indicator: "triangle", className: header(), children: [state === 'done' ? _jsx(Check, { className: mark() }) : _jsx(Cross, { className: mark() }), _jsx("span", { className: words(), children: label })] })), _jsx(DisclosurePanel, { children: _jsx("div", { className: isPlain ? list() : panel(), children: children }) })] }));
}
