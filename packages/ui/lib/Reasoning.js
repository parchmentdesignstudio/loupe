import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Disclosure, DisclosureHeader, DisclosurePanel } from './Disclosure.js';
import { TextEffect } from './TextEffect.js';
import { tv } from './tv.js';
// What a model thought before it answered, shut under a small heading, as most people want the answer and only some
// want to see how it was reached. Opened, it's quieter than the reply and set in from it by a rule, so it never reads
// as the answer. While the model is still thinking, a ray runs over the heading
export const reasoning = tv({
    slots: {
        base: 'transition-[opacity,translate] duration-300 ease-standard motion-reduce:transition-none starting:translate-y-1 starting:opacity-0',
        header: 'text-label text-muted',
        content: 'flex flex-col gap-(--reasoning-gap) border-s border-bleed/12 ps-(--reasoning-indent) pt-(--reasoning-padding-top) font-(family-name:--typeface-body) text-label text-pretty text-muted',
    },
});
/** A model's thinking before a reply, shut under a heading that opens it */
export function Reasoning({ isThinking = false, label = 'Thought it through', thinkingLabel = 'Thinking', defaultExpanded, children, className }) {
    const { base, header, content } = reasoning();
    return (_jsxs(Disclosure, { size: "small", defaultExpanded: defaultExpanded, className: base({ className }), children: [_jsx(DisclosureHeader, { className: header(), children: isThinking ? _jsx(TextEffect, { variant: "ray", loop: true, children: thinkingLabel }) : label }), _jsx(DisclosurePanel, { children: _jsx("div", { className: content(), children: children }) })] }));
}
