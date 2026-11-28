import { type ReactNode, useId } from 'react';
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

export interface ApprovalProps {
	/** What's being asked, as a question, such as Save this view as invoices.json? */
	children: ReactNode;
	/** What it would do, such as a Code with the file it would write or the values it would send, under the question */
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
export function Approval({ children, details, onApprove, onDeny, approveLabel = 'Approve', denyLabel = 'Deny', isPending = false, pendingLabel = 'Sending your answer', outcome, outcomeLabel, className }: ApprovalProps) {
	const id = useId();
	const { base, prompt, details: detailsSlot, actions } = approval();
	if (outcome) {
		return (
			<Activity state={outcome === 'approved' ? 'done' : 'stopped'} className={className}>
				{outcomeLabel ?? endings[outcome]}
			</Activity>
		);
	}
	return (
		<Group aria-labelledby={id} className={base({ className })}>
			<p id={id} className={prompt()}>
				{children}
			</p>
			{details && (
				<div className={detailsSlot()}>
					{details}
				</div>
			)}
			{isPending ? (
				<Activity state="working">{pendingLabel}</Activity>
			) : (
				<div className={actions()}>
					<Button size="small" onPress={onApprove}>
						{approveLabel}
					</Button>
					<Button size="small" variant="secondary" onPress={onDeny}>
						{denyLabel}
					</Button>
				</div>
			)}
		</Group>
	);
}
