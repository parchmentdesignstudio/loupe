import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useId, useLayoutEffect, useState } from 'react';
import { Group } from 'react-aria-components/Group';
import { Activity } from './Activity.js';
import { useArriving } from './arriving.js';
import { Button } from './Button.js';
import { reducesMotion } from './media.js';
import { tv } from './tv.js';
// An assistant asking before it does something that can't be taken back, such as writing a file. It sits in a recessed
// well in the reply — dropped to the page's ground, with an inset shadow under its top lip and a light edge along its
// bottom — so what's inside it, the details and its buttons, lift off it, with the yes as the primary button. What it
// would do, such as the file it would write, sits above the question and buttons, so you look it over and land on the
// decision. Once answered, the buttons give way to a line saying the answer's on its way, so it can't be answered
// twice. Once it's settled, the well gives way to an Activity line, as by then it's one more thing that happened. The
// well fades out before the line takes its place, so the one reads as becoming the other
export const approval = tv({
    slots: {
        base: [
            'flex flex-col gap-(--approval-gap) rounded-(--approval-radius) bg-(--approval-fill,var(--color-ground)) p-(--approval-padding) font-(family-name:--typeface-body) text-ink [--bleed:var(--ground-bleed)]',
            'inset-shadow-well shadow-[0_1px_0_var(--well-lowlight)] [--well-lowlight:light-dark(var(--color-white),color-mix(in_oklab,var(--bleed)_8%,transparent))]',
            'transition-[opacity,translate] duration-base ease-standard motion-reduce:transition-none arrive:translate-y-1 arrive:opacity-0 data-leaving:animate-fade-out',
        ],
        details: 'min-w-0 [--card-radius:var(--radius-lg)] [--code-radius:var(--radius-lg)]',
        bar: 'flex flex-wrap items-start justify-between gap-x-4 gap-y-2 py-1 pe-1',
        prompt: 'min-w-44 flex-1 py-(--button-small-padding-y) text-body font-(--weight-medium) text-pretty',
        actions: 'ms-auto flex shrink-0 flex-wrap items-center gap-2',
    },
    variants: {
        // With details above it, the prompt lines up with the 16px inner keyline of Code and Card; on its own, its
        // start padding matches its vertical room
        hasDetails: {
            true: { bar: 'ps-4' },
            false: { bar: 'ps-2' },
        },
    },
});
const endings = { approved: 'Approved', denied: 'Denied', ended: 'Ended without an answer' };
/** A question an assistant asks before it acts, with a button for yes and one for no */
export function Approval({ children, details, onApprove, onDeny, approveLabel = 'Approve', denyLabel = 'Deny', isPending = false, pendingLabel = 'Sending your answer', outcome, outcomeLabel, className }) {
    const id = useId();
    const { base, details: detailsSlot, bar, prompt, actions } = approval({ hasDetails: Boolean(details) });
    const arriving = useArriving();
    // The outcome the line shows, once the card has faded out. Only a card fades, so one it opens with, a change from
    // one outcome to another, and any with reduced motion, when there's no fade to wait for, show at once
    const [shown, setShown] = useState(outcome);
    if (shown !== outcome && (!outcome || shown !== undefined || reducesMotion()))
        setShown(outcome);
    // If no CSS animation is actually running (e.g. animations disabled in CSS or jsdom), settle straight away
    // rather than staying inert waiting for an onAnimationEnd that will never fire
    useLayoutEffect(() => {
        if (!outcome || shown === outcome)
            return;
        const element = arriving.ref.current;
        if (!element)
            return;
        const { animationName, animationDuration } = getComputedStyle(element);
        if (animationName === 'none' || !animationDuration || animationDuration === '0s') {
            const settle = () => setShown(outcome);
            settle();
        }
    }, [outcome, shown, arriving.ref]);
    if (outcome && shown === outcome) {
        return (_jsx(Activity, { state: outcome === 'approved' ? 'done' : 'stopped', className: className, children: outcomeLabel ?? endings[outcome] }));
    }
    return (_jsxs(Group, { ...arriving, "aria-labelledby": id, "data-leaving": outcome ? '' : undefined, inert: Boolean(outcome), onAnimationEnd: (event) => {
            if (outcome && event.target === event.currentTarget)
                setShown(outcome);
        }, className: base({ className }), children: [details && (_jsx("div", { className: detailsSlot(), children: details })), _jsxs("div", { className: bar(), children: [_jsx("p", { id: id, className: prompt(), children: children }), isPending ? (_jsx("div", { className: actions(), children: _jsx(Activity, { state: "working", className: "py-(--button-small-padding-y)", children: pendingLabel }) })) : (_jsxs("div", { className: actions(), children: [_jsx(Button, { size: "small", variant: "secondary", onPress: onDeny, children: denyLabel }), _jsx(Button, { size: "small", onPress: onApprove, children: approveLabel })] }))] })] }));
}
