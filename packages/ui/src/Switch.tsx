import { type ReactNode, createContext, useContext, useId } from 'react';
import { composeRenderProps } from 'react-aria-components/composeRenderProps';
import { Switch as AriaSwitch, type SwitchProps as AriaSwitchProps } from 'react-aria-components/Switch';
import { choice, choiceRing } from './Checkbox.js';
import { field } from './Field.js';
import { focusRing, tv } from './tv.js';

// Each part answers to the states React Aria sets on the label, as a checkbox's box does
const toggle = tv({
	slots: {
		// Its height is the handle's 12px and 2px of padding each side, so it centres on the label's first line.
		// On, the track turns the green a success status uses, under a white handle. Off in the dark, the track is a toggle
		// group's tray, raised's fill with the dark edge, so the handle is what stands out. Disabled, it's flat, as a
		// disabled button is: no well, no lift and no green, so only where the handle sits says it's on. The well is only
		// there when it's not disabled, as inset-shadow-none comes earlier in the CSS than inset-shadow-well and would lose
		track: [
			focusRing(),
			'relative my-[calc((1lh-1rem)/2)] flex w-7 shrink-0 items-center p-0.5 transition-colors duration-fast ease-standard forced-colors:border forced-colors:border-[ButtonText] motion-reduce:transition-none [[data-show-focus]>&]:outline-2',
			choiceRing,
			'group-not-data-selected/choice:[--edge:light-dark(color-mix(in_oklab,var(--bleed)_12%,transparent),var(--dark-edge))] group-not-data-selected/choice:group-not-data-disabled/choice:bg-[light-dark(color-mix(in_oklab,var(--bleed)_16%,transparent),var(--color-raised))]',
			'group-data-selected/choice:group-not-data-disabled/choice:bg-(--switch-on-fill,var(--color-tone-success)) forced-colors:group-data-selected/choice:bg-[Highlight]',
			'group-not-data-disabled/choice:inset-shadow-well group-data-disabled/choice:bg-bleed/12 forced-colors:group-data-disabled/choice:border-[GrayText]',
		],
		// It stretches by its width rather than a scale, so its corners stay round, and it moves and stretches on a spring.
		// The colour changes without one, as a colour can't overshoot
		// Each sits in the 8px the handle leaves at one end, so the handle covers whichever isn't true. Positioned, the handle
		// paints over them
		on: 'absolute inset-y-0 start-0.5 hidden w-2 items-center justify-center text-white on-off-labels:flex group-data-disabled/choice:text-muted',
		off: 'absolute inset-y-0 end-0.5 hidden w-2 items-center justify-center on-off-labels:flex',
		// On, it sits against the far end: the track's 24px inside less its own width, as a translate's percentage is of
		// the handle itself. So however wide it stretches, it stays against that end and reaches into the track, with
		// nothing to flip as it crosses. Anywhere on the switch or its label, not just the handle, stretches it a little,
		// and a press a little further, with the browser's own :hover standing in until React Aria hydrates. Disabled, the
		// handle stays white in the light, and dims in the dark, where full white would look switched on
		handle: [
			'relative h-3 w-4 shrink-0 bg-(--switch-handle,var(--color-knob)) shadow-handle [transition:translate_var(--duration-slow)_var(--ease-spring),width_var(--duration-slow)_var(--ease-spring),background-color_200ms_var(--ease-standard)] forced-colors:bg-[ButtonText] motion-reduce:transition-none',
			'group-data-selected/choice:translate-x-[calc(1.5rem-100%)] rtl:group-data-selected/choice:translate-x-[calc(100%-1.5rem)] group-data-selected/choice:group-not-data-disabled/choice:bg-(--switch-on-handle,var(--color-white)) forced-colors:group-data-selected/choice:group-not-data-disabled/choice:bg-[HighlightText]',
			'group-data-hovered/choice:group-not-data-pressed/choice:w-4.5 group-hover/choice:group-not-data-disabled/choice:group-not-data-pressed/choice:w-4.5 group-data-pressed/choice:w-5',
			'group-data-disabled/choice:bg-[light-dark(var(--color-white),color-mix(in_oklab,var(--color-knob)_50%,transparent))] group-data-disabled/choice:shadow-none forced-colors:group-data-disabled/choice:bg-[GrayText]',
		],
	},
	variants: {
		// As a button's: rounded corners, the handle's 2px less than the track's so they sit concentric. Or full, a pill
		// with a round handle
		shape: {
			rounded: { track: 'rounded-(--switch-radius)', handle: 'rounded-[calc(var(--switch-radius)-2px)]' },
			full: { track: 'rounded-full', handle: 'rounded-full' },
		},
	},
	defaultVariants: {
		shape: 'rounded',
	},
});

// Where the switch sits beside its label, and whether it's one of a group's rows
const row = tv({
	slots: {
		base: '',
		text: 'flex min-w-0 flex-col',
		description: 'font-(family-name:--typeface-body) text-control text-muted',
	},
	variants: {
		// At the end, the label leads and the switches line up down the far side, however long the labels, as a phone's
		// settings have them. The whole row still presses it
		placement: {
			start: '',
			end: { base: 'flex-row-reverse justify-between gap-4' },
		},
		// A line between each of a group's rows, as a divided list has
		isInGroup: {
			true: { base: 'border-t border-bleed/8 py-(--switch-group-padding-y) first:border-t-0 first:pt-0 last:pb-0' },
		},
	},
});

// Set by a SwitchGroup, so its switches sit at the end of their rows, with lines between
const InGroup = createContext(false);

export interface SwitchProps extends AriaSwitchProps {
	/** Rounded corners, as a button's, or full, a pill. Rounded by default */
	shape?: 'rounded' | 'full';
	/** Before its label, or at the end of the row, after it. Start by default, and end in a SwitchGroup */
	placement?: 'start' | 'end';
	/** A line under the label, such as what the setting does */
	description?: ReactNode;
}

/** An on and off setting that takes effect straight away, with its label as children */
export function Switch({ shape, placement, description, ...props }: SwitchProps) {
	const isInGroup = useContext(InGroup);
	// With a description, which sits inside the label, the name points at the label's own words, so it doesn't run on
	// into the description
	const labelledBy = useId();
	const describedBy = useId();
	const layout = row({ placement: placement ?? (isInGroup ? 'end' : 'start'), isInGroup });
	return (
		<AriaSwitch
			{...props}
			aria-labelledby={props['aria-labelledby'] ?? (description ? labelledBy : undefined)}
			aria-describedby={[props['aria-describedby'], description ? describedBy : undefined].filter(Boolean).join(' ') || undefined}
			className={composeRenderProps(props.className, (className) => choice({ className: layout.base({ className }) }))}
		>
			{composeRenderProps(props.children, (children) => {
				const slots = toggle({ shape });
				return (
					<>
						<span className={slots.track()}>
							<span aria-hidden className={slots.on()}>
								<span className="h-1.5 w-px rounded-full bg-current" />
							</span>
							<span aria-hidden className={slots.off()}>
								<span className="size-1 rounded-full border border-muted" />
							</span>
							<span className={slots.handle()} />
						</span>
						{description ? (
							<span className={layout.text()}>
								<span id={labelledBy}>{children}</span>
								<span id={describedBy} className={layout.description()}>
									{description}
								</span>
							</span>
						) : (
							children
						)}
					</>
				);
			})}
		</AriaSwitch>
	);
}

export interface SwitchGroupProps {
	/** What the switches are about, such as Email. It names the group for screen readers too */
	label?: ReactNode;
	/** Its Switches */
	children?: ReactNode;
	className?: string;
}

const group = field();

/**
 * Switches under one heading, each on its own row with a line between, its label first and its switch at the end. For
 * a few settings that take effect straight away, such as which emails to get
 */
export function SwitchGroup({ label, children, className }: SwitchGroupProps) {
	return (
		<fieldset className={['m-0 flex min-w-0 flex-col border-0 p-0', className].filter(Boolean).join(' ')}>
			{label && <legend className={group.label({ className: 'mb-3 p-0' })}>{label}</legend>}
			<div className="flex flex-col">
				<InGroup.Provider value>{children}</InGroup.Provider>
			</div>
		</fieldset>
	);
}
