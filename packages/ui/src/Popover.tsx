import type { ReactNode } from 'react';
import { composeRenderProps } from 'react-aria-components/composeRenderProps';
import { OverlayArrow, Popover as AriaPopover, type PopoverProps as AriaPopoverProps } from 'react-aria-components/Popover';
import { tv } from './tv.js';

// Shared by popovers and the lists of selects, combo boxes and menus. It comes and goes by React Aria's data-entering
// and data-exiting, which only a page React has hydrated can set, as nothing opens before then
export const popover = tv({
	base: [
		'rounded-(--popover-radius) bg-(--popover-fill,var(--color-overlay)) [--bleed:var(--overlay-bleed)] text-(color:--popover-text,var(--color-ink)) shadow-overlay [--shadow-overlay-color:var(--popover-shadow)] outline-0',
		'data-entering:animate-enter motion-reduce:data-entering:animate-fade-in data-exiting:animate-exit motion-reduce:data-exiting:animate-fade-out',
	],
});

export interface PopoverProps extends Omit<AriaPopoverProps, 'children'> {
	/** Points back at what opened it, for a popover that isn't a list */
	showArrow?: boolean;
	children: ReactNode;
}

/** Content that floats beside what opened it, such as a DialogTrigger's button */
export function Popover({ showArrow = false, children, ...props }: PopoverProps) {
	return (
		<AriaPopover offset={showArrow ? 12 : 8} {...props} className={composeRenderProps(props.className, (className) => popover({ className }))}>
			{showArrow && (
				<OverlayArrow className="group">
					<svg aria-hidden="true" width={14} height={8} viewBox="0 0 14 8" className="block fill-(--popover-fill,var(--color-overlay)) drop-shadow-[0_1px_0_var(--edge)] group-data-[placement=bottom]:rotate-180 group-data-[placement=left]:-rotate-90 group-data-[placement=right]:rotate-90">
						<path d="M0 0 7 7 14 0Z" />
					</svg>
				</OverlayArrow>
			)}
			{children}
		</AriaPopover>
	);
}
