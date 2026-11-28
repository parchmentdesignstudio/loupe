import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useId } from 'react';
import { Group } from 'react-aria-components';
import { Activity } from './Activity.js';
import { Button } from './Button.js';
import { tv } from './tv.js';
// An assistant asking before it does something that can't be taken back, such as writing a file. It's a raised card
// in the reply, as it's the one part of a reply that waits on the person, with the yes as the primary button. Once
// answered, the buttons give way to a line saying the answer's on its way, so it can't be answered twice. Once it's
// settled, the card gives way to an Activity line, as by then it's one more thing that happened. What it would do, such
// as the file it would write, sits under the question, so it's answered knowing
export const approval = tv({
    slots: {
        base: 'flex flex-col gap-(--approval-gap) rounded-(--approval-radius) bg-raised p-(--approval-padding) font-(family-name:--typeface-body) text-ink shadow-raised transition-[opacity,translate] duration-300 ease-standard [--bleed:var(--raised-bleed)] motion-reduce:transition-none starting:translate-y-1 starting:opacity-0',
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
    if (outcome) {
        return (_jsx(Activity, { state: outcome === 'approved' ? 'done' : 'stopped', className: className, children: outcomeLabel ?? endings[outcome] }));
    }
    return (_jsxs(Group, { "aria-labelledby": id, className: base({ className }), children: [_jsx("p", { id: id, className: prompt(), children: children }), details && (_jsx("div", { className: detailsSlot(), children: details })), isPending ? (_jsx(Activity, { state: "working", children: pendingLabel })) : (_jsxs("div", { className: actions(), children: [_jsx(Button, { size: "small", onPress: onApprove, children: approveLabel }), _jsx(Button, { size: "small", variant: "secondary", onPress: onDeny, children: denyLabel })] }))] }));
}
