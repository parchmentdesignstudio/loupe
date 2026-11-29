import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useArriving } from './arriving.js';
import { Check, Cross } from './glyphs.js';
import { Scribble } from './Scribble.js';
import { TextEffect } from './TextEffect.js';
import { tv } from './tv.js';
// A line in a reply for something an assistant did besides write, such as reading a guide or drawing a view. It's
// smaller and quieter than the reply's words, as it's how the answer was reached rather than the answer. While it's
// under way a pen writes beside it and a ray runs over its words. Once it's done, the pen gives way to a tick, and to a
// cross when it failed or was stopped. Only a failure takes the danger colour, so one that was turned down or stopped
// on purpose doesn't read as an error. It rises into place as it arrives, as a reply does, and its tick fades in
export const activity = tv({
    slots: {
        base: 'flex min-w-0 items-center gap-(--activity-gap) font-(family-name:--typeface-body) text-label text-muted transition-[opacity,translate] duration-base ease-standard motion-reduce:transition-none arrive:translate-y-1 arrive:opacity-0',
        mark: 'size-4 shrink-0 fill-none stroke-current stroke-[1.5] transition-opacity duration-base motion-reduce:transition-none arrive:opacity-0',
        label: 'min-w-0 truncate',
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
/** One thing an assistant did on the way to a reply, such as a tool it called, as a line saying what and how it went */
export function Activity({ state = 'done', children, className }) {
    const { base, mark, label } = activity({ state });
    // So its tick shows as it arrives, rather than fading in after, and fades in only when it takes the pen's place
    const arriving = useArriving();
    return (_jsxs("p", { ...arriving, className: base({ className }), "data-state": state, children: [state === 'working' ? _jsx(Scribble, {}) : state === 'done' ? _jsx(Check, { className: mark() }) : _jsx(Cross, { className: mark() }), state === 'working' ? (_jsx(TextEffect, { variant: "ray", loop: true, className: label(), children: children })) : (_jsx("span", { className: label(), children: children }))] }));
}
