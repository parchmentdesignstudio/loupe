import { type ReactNode } from 'react';
export declare const approval: import("tailwind-variants").TVReturnType<{
    hasDetails: {
        true: {
            bar: string;
            outcomeTrack: string;
            wellTrack: string;
        };
        false: {
            bar: string;
            outcomeTrack: string;
            wellTrack: string;
        };
    };
    settled: {
        true: {
            outcomeTrack: string;
            outcomeInner: string;
        };
        false: {
            outcomeTrack: string;
            outcomeInner: string;
        };
    };
}, {
    shell: string;
    outcomeTrack: string;
    outcomeInner: string;
    wellTrack: string;
    base: string[];
    details: string;
    bar: string;
    prompt: string;
    actions: string;
}, undefined, undefined, undefined, undefined>;
export interface ApprovalProps {
    /** What's being asked, as a question, such as Save this view as invoices.json? */
    children: ReactNode;
    /** What it would do, such as a Code with the file it would write or the values it would send, above the question */
    details?: ReactNode;
    onApprove?: () => void;
    onDeny?: () => void;
    /** The yes, Approve unless set */
    approveLabel?: string;
    /** The no, Deny unless set */
    denyLabel?: string;
    /** An answer has been sent and isn't settled yet. The buttons give way to a line saying so */
    isPending?: boolean;
    /** That line, Sending your answer unless set */
    pendingLabel?: string;
    /** How it ended: approved, denied, or ended some other way, such as the reply being stopped. With one, it's a line
        saying so in place of the card */
    outcome?: 'approved' | 'denied' | 'ended';
    /** The line once it's ended, in place of Approved, Denied or Ended without an answer */
    outcomeLabel?: string;
    className?: string;
}
/** A question an assistant asks before it acts, with a button for yes and one for no */
export declare function Approval({ children, details, onApprove, onDeny, approveLabel, denyLabel, isPending, pendingLabel, outcome, outcomeLabel, className }: ApprovalProps): import("react").JSX.Element;
