import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useArriving } from './arriving.js';
import { Disclosure, DisclosureHeader, DisclosurePanel } from './Disclosure.js';
import { TextEffect } from './TextEffect.js';
import { tv } from './tv.js';
// What a model thought before it answered, shut under a small heading, as most people want the answer and only some
// want to see how it was reached. Opened, it's quieter than the reply and set in from it by a rule, so it never reads
// as the answer. While the model is still thinking, a ray runs over the heading
export const reasoning = tv({
    slots: {
        base: 'transition-[opacity,translate] duration-base ease-standard motion-reduce:transition-none arrive:translate-y-1 arrive:opacity-0',
        header: 'gap-(--reasoning-triangle-gap) text-label text-muted',
        // The thinking's first line is trimmed to its cap height and its last to its descenders, so the rule runs as far
        // as the words do rather than their line height. Where text-box isn't supported, the rule runs a few pixels past
        content: '*:[text-box-edge:cap_text] [&>:first-child:not(:last-child)]:[text-box-trim:trim-start] [&>:last-child:not(:first-child)]:[text-box-trim:trim-end] [&>:only-child]:[text-box-trim:trim-both] flex flex-col gap-(--reasoning-gap) border-s border-bleed/12 ps-(--reasoning-indent) pt-(--reasoning-padding-top) font-(family-name:--typeface-body) text-label text-pretty text-muted',
    },
});
/** A model's thinking before a reply, shut under a heading that opens it */
export function Reasoning({ isThinking = false, label = 'Thought it through', thinkingLabel = 'Thinking', defaultExpanded, children, className }) {
    const { base, header, content } = reasoning();
    const arriving = useArriving();
    return (_jsxs(Disclosure, { ...arriving, size: "small", defaultExpanded: defaultExpanded, className: base({ className }), children: [_jsx(DisclosureHeader, { indicator: "triangle", className: header(), children: isThinking ? _jsx(TextEffect, { variant: "ray", loop: true, children: thinkingLabel }) : label }), _jsx(DisclosurePanel, { children: _jsx("div", { className: content(), children: children }) })] }));
}
