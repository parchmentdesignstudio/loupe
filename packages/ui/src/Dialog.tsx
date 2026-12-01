import type { ReactNode } from 'react';
import { composeRenderProps } from 'react-aria-components/composeRenderProps';
import { Dialog as AriaDialog, type DialogProps, Heading, type HeadingProps } from 'react-aria-components/Dialog';
import { Modal as AriaModal, ModalOverlay, type ModalOverlayProps } from 'react-aria-components/Modal';
import { Button } from './Button.js';
import { Cross } from './glyphs.js';
import { tv } from './tv.js';

export { DialogTrigger } from 'react-aria-components/Dialog';
export type { DialogProps };

// In a popover the padding is --dialog-popover-padding, 16px, not 24px. DialogActions reads it to sit flush to the edges either way
const dialog = tv({ base: 'max-h-[inherit] overflow-auto rounded-[inherit] p-(--dialog-padding) outline-0 [[data-placement]>&]:[--dialog-padding:var(--dialog-popover-padding)] [:where(&)]:relative' });
const heading = tv({
	base: 'pr-(--dialog-heading-padding-right) font-(family-name:--typeface-body) text-balance text-ink',
	variants: {
		// A title, or the body's size, for a popover's or a bar's, which sits closer to what's round it
		size: {
			title: 'text-title',
			body: 'text-body',
		},
	},
	defaultVariants: { size: 'title' },
});

/** What a Modal or Popover holds. Give it a DialogHeading, or an aria-label */
export function Dialog(props: DialogProps) {
	return <AriaDialog {...props} className={dialog({ className: props.className })} />;
}

export interface DialogHeadingProps extends HeadingProps {
	/** A title, or the body's size, for a popover's or a bar's. A title unless set */
	size?: 'title' | 'body';
}

export function DialogHeading({ size, ...props }: DialogHeadingProps) {
	return <Heading slot="title" {...props} className={heading({ size, className: props.className })} />;
}

/** The dialog's actions, in a footer flush to its edges. A Button with slot="close" closes it */
export interface DialogActionsProps {
	children: ReactNode;
}

export function DialogActions({ children }: DialogActionsProps) {
	// The negative margins undo the padding of the dialog or drawer it's in
	return <div data-dialog-actions className="-mx-(--dialog-padding) mt-(--dialog-padding) -mb-(--dialog-padding) flex flex-wrap justify-end gap-2 bg-(--dialog-actions-fill,var(--color-panel)) shadow-[inset_0_.5px_var(--color-scrim)] px-(--dialog-padding) py-4">{children}</div>;
}

export interface DialogCloseProps {
	/** Names the button for screen readers */
	'aria-label'?: string;
	/** In place of its corner, such as static in a bar of its own */
	className?: string;
}

/** A close button for a dialog's corner */
export function DialogClose({ 'aria-label': label = 'Close', className = 'absolute top-5 right-5' }: DialogCloseProps) {
	return (
		<Button slot="close" variant="ghost" shape="full" size="small" aria-label={label} className={className}>
			<Cross />
		</Button>
	);
}

// The backdrop and the panel come and go by the data-entering and data-exiting React Aria sets on each
const modal = tv({
	slots: {
		overlay: 'fixed inset-0 z-50 flex min-h-full justify-center bg-(--modal-backdrop,color-mix(in_oklab,var(--color-ground)_88%,transparent)) p-4 data-entering:animate-modal-backdrop-in data-exiting:animate-modal-backdrop-out motion-reduce:data-entering:animate-none motion-reduce:data-exiting:animate-none',
		panel: 'max-h-(--modal-max-height) w-full overflow-hidden rounded-(--modal-radius) bg-(--modal-fill,var(--color-overlay)) [--bleed:var(--overlay-bleed)] text-ink shadow-overlay [--shadow-overlay-color:var(--modal-shadow)] data-entering:animate-modal-in motion-reduce:data-entering:animate-none data-exiting:animate-modal-out motion-reduce:data-exiting:animate-none',
	},
	variants: {
		size: {
			small: { panel: 'max-w-sm' },
			medium: { panel: 'max-w-md' },
			large: { panel: 'max-w-2xl' },
			// The whole window but its margin, for a view that needs the room, such as a page drawn in a chat
			full: { panel: 'h-full max-w-none' },
		},
		// In the middle of the window, or near its top, as a search does, so what it finds grows down
		placement: {
			center: { overlay: 'items-center' },
			top: { overlay: 'items-start pt-[12vh]' },
		},
	},
	defaultVariants: {
		size: 'medium',
		placement: 'center',
	},
});

export interface ModalProps extends ModalOverlayProps {
	size?: 'small' | 'medium' | 'large' | 'full';
	/** In the middle of the window, or near its top, as a search is. In the middle unless set */
	placement?: 'center' | 'top';
}

/** A dialog over the page, which it dims. isDismissable lets a click outside close it */
export function Modal({ size, placement, children, ...props }: ModalProps) {
	const slots = modal({ size, placement });
	return (
		<ModalOverlay {...props} className={composeRenderProps(props.className, (className) => slots.overlay({ className }))}>
			<AriaModal className={slots.panel()}>{children}</AriaModal>
		</ModalOverlay>
	);
}
