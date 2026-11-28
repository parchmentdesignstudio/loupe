import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Disclosure, DisclosureHeader, DisclosurePanel } from './Disclosure.js';
import { Check, Cross } from './glyphs.js';
import { tv } from './tv.js';
// A run of Activity lines, such as three lookups and a drawing, which would push the answer down. While they're under
// way they're all in view, so it's clear what's happening. Once they're done they fold into one line saying what came
// of them, which opens to the lines, set in from a rule as Reasoning is. The line is marked as an Activity is, so a
// failed run still reads as one
export const activityGroup = tv({
    slots: {
        base: 'transition-[opacity,translate] duration-300 ease-standard motion-reduce:transition-none starting:translate-y-1 starting:opacity-0',
        list: 'flex flex-col gap-(--activity-group-gap)',
        header: 'gap-(--activity-gap) text-label text-muted',
        mark: 'size-4 shrink-0 fill-none stroke-current stroke-[1.5] transition-opacity duration-base motion-reduce:transition-none starting:opacity-0',
        label: 'min-w-0 truncate',
        panel: 'flex flex-col gap-(--activity-group-gap) border-s border-bleed/12 ps-(--activity-group-indent) pt-(--activity-group-padding-top)',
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
export function ActivityGroup({ state = 'done', label, defaultExpanded, children, className }) {
    const { base, list, header, mark, label: words, panel } = activityGroup({ state });
    if (state === 'working')
        return _jsx("div", { className: list({ className: base({ className }) }), children: children });
    return (_jsxs(Disclosure, { size: "small", defaultExpanded: defaultExpanded, className: base({ className }), children: [_jsxs(DisclosureHeader, { className: header(), children: [state === 'done' ? _jsx(Check, { className: mark() }) : _jsx(Cross, { className: mark() }), _jsx("span", { className: words(), children: label })] }), _jsx(DisclosurePanel, { children: _jsx("div", { className: panel(), children: children }) })] }));
}
