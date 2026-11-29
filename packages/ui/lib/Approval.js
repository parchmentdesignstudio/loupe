import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useId, useLayoutEffect, useState } from 'react';
import { Group } from 'react-aria-components/Group';
import { Activity } from './Activity.js';
import { useArriving } from './arriving.js';
import { Button } from './Button.js';
import { reducesMotion } from './media.js';
import { tv } from './tv.js';
// An assistant asking before it does something that can't be taken back, such as writing a file. It's a raised card
// in the reply, as it's the one part of a reply that waits on the person, with the yes as the primary button. Once
// answered, the buttons give way to a line saying the answer's on its way, so it can't be answered twice. Once it's
// settled, the card gives way to an Activity line, as by then it's one more thing that happened. What it would do, such
// as the file it would write, sits under the question, so it's answered knowing. The card fades out before the line
// takes its place, so the one reads as becoming the other
export const approval = tv({
    slots: {
        base: 'flex flex-col gap-(--approval-gap) rounded-(--approval-radius) bg-raised p-(--approval-padding) font-(family-name:--typeface-body) text-ink shadow-raised transition-[opacity,translate] duration-base ease-standard [--bleed:var(--raised-bleed)] motion-reduce:transition-none arrive:translate-y-1 arrive:opacity-0 data-leaving:animate-fade-out',
        details: 'min-w-0',
        prompt: 'text-body text-pretty',
        actions: 'flex flex-wrap gap-2',
    },
});
const endings = { approved: 'Approved', denied: 'Denied', ended: 'Ended without an answer' };
/** A question an assistant asks before it acts, with a button for yes and one for no */
export function Approval({ children, details, onApprove, onDeny, approveLabel = 'Approve', denyLabel = 'Deny', isPending = false, pendingLabel = 'Sending your answer', outcome, outcomeLabel, className }) {
    const id = useId();
    const { base, prompt, details: detailsSlot, actions } = approval();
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
        }, className: base({ className }), children: [_jsx("p", { id: id, className: prompt(), children: children }), details && (_jsx("div", { className: detailsSlot(), children: details })), isPending ? (_jsx(Activity, { state: "working", children: pendingLabel })) : (_jsxs("div", { className: actions(), children: [_jsx(Button, { size: "small", onPress: onApprove, children: approveLabel }), _jsx(Button, { size: "small", variant: "secondary", onPress: onDeny, children: denyLabel })] }))] }));
}
