import type { ReactNode } from 'react';
import { composeRenderProps } from 'react-aria-components/composeRenderProps';
import { OverlayArrow, Tooltip as AriaTooltip, type TooltipProps as AriaTooltipProps } from 'react-aria-components/Tooltip';
import { KeyboardVariantContext } from './Keyboard.js';
import { tv } from './tv.js';

export { TooltipTrigger } from 'react-aria-components/Tooltip';

// It comes and goes by React Aria's data-entering and data-exiting, as a popover does
const tooltip = tv({
	base: [
		'max-w-64 rounded-(--tooltip-radius) bg-(--tooltip-fill,var(--color-inverse)) px-(--tooltip-padding-x) py-(--tooltip-padding-y) font-(family-name:--typeface-body) text-label text-(color:--tooltip-text,var(--color-paper)) [&_kbd]:ms-2',
		'data-entering:animate-enter motion-reduce:data-entering:animate-fade-in data-exiting:animate-fade-out',
	],
});

export interface TooltipProps extends Omit<AriaTooltipProps, 'children'> {
	/** Points at the control it labels */
	showArrow?: boolean;
	children: ReactNode;
}

/** A short label for a control, shown on hover and keyboard focus. It sits in a TooltipTrigger with the control */
export function Tooltip({ showArrow = false, children, ...props }: TooltipProps) {
	return (
		<AriaTooltip offset={8} {...props} className={composeRenderProps(props.className, (className) => tooltip({ className }))}>
			{showArrow && (
				<OverlayArrow className="group">
					<svg aria-hidden="true" width={10} height={5} viewBox="0 0 10 5" className="block fill-inverse group-data-[placement=bottom]:rotate-180 group-data-[placement=left]:-rotate-90 group-data-[placement=right]:rotate-90">
						<path d="M0 0 5 5 10 0Z" />
					</svg>
				</OverlayArrow>
			)}
			<KeyboardVariantContext.Provider value="plain">{children}</KeyboardVariantContext.Provider>
		</AriaTooltip>
	);
}
