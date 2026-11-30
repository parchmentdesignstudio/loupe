import type { ReactNode } from 'react';
import { composeRenderProps } from 'react-aria-components/composeRenderProps';
import { Radio as AriaRadio, RadioGroup as AriaRadioGroup, type RadioGroupProps as AriaRadioGroupProps, type RadioProps } from 'react-aria-components/RadioGroup';
import { choice, choiceRing } from './Checkbox.js';
import { Description, FieldError, type FieldTextProps, Label } from './Field.js';
import { composeClassName, focusRing, tv } from './tv.js';

// White whether chosen or not, as a checkbox is, with an ink dot that grows in when it's chosen. Each answers to the
// states React Aria sets on the label, as a checkbox's box does. Invalid, it's red, unless it's disabled as well, when
// it goes flat and grey as any disabled one does
const dot = tv({
	slots: {
		base: [
			focusRing(),
			'my-[calc((1lh-1rem)/2)] flex size-4 shrink-0 items-center justify-center rounded-full bg-(--radio-fill,var(--color-raised)) shadow-raised [--shadow-raised-color:var(--radio-shadow)] transition-[scale] duration-fast ease-standard forced-colors:border forced-colors:border-[ButtonText] motion-reduce:transition-none [[data-show-focus]>&]:outline-2',
			choiceRing,
			'group-data-pressed/choice:scale-(--radio-press-scale)',
			'group-data-invalid/choice:group-not-data-disabled/choice:shadow-invalid forced-colors:group-data-invalid/choice:group-not-data-disabled/choice:border-[Mark]',
			'group-data-disabled/choice:bg-bleed/12 group-data-disabled/choice:shadow-none forced-colors:group-data-disabled/choice:border-[GrayText]',
		],
		mark: [
			'size-1.5 scale-100 rounded-full bg-(--radio-dot,var(--color-ink)) transition-[scale] duration-200 ease-standard forced-colors:bg-[ButtonText] motion-reduce:transition-none',
			'group-not-data-selected/choice:scale-0 group-not-data-selected/choice:duration-100 group-not-data-selected/choice:ease-exit',
			'group-data-invalid/choice:group-not-data-disabled/choice:bg-danger forced-colors:group-data-invalid/choice:group-not-data-disabled/choice:bg-[Mark]',
			'group-data-disabled/choice:bg-muted forced-colors:group-data-disabled/choice:bg-[GrayText]',
		],
	},
});

const { base: radioDot, mark: radioMark } = dot();

/** One option in a RadioGroup, with its label as children */
export type { RadioProps };

export function Radio(props: RadioProps) {
	return (
		<AriaRadio {...props} className={composeRenderProps(props.className, (className) => choice({ className }))}>
			{composeRenderProps(props.children, (children) => (
				<>
					<span className={radioDot()}>
						<span className={radioMark()} />
					</span>
					{children}
				</>
			))}
		</AriaRadio>
	);
}

export interface RadioGroupProps extends Omit<AriaRadioGroupProps, 'children'>, FieldTextProps {
	children?: ReactNode;
}

/** Options where only one can be chosen. Set orientation to horizontal to lay them in a row */
export function RadioGroup({ label, description, errorMessage, children, ...props }: RadioGroupProps) {
	return (
		<AriaRadioGroup {...props} className={composeClassName(props.className, 'group flex flex-col gap-1.5')}>
			{label && <Label>{label}</Label>}
			<div className="flex flex-col group-data-[orientation=horizontal]:flex-row group-data-[orientation=horizontal]:flex-wrap group-data-[orientation=horizontal]:gap-x-6">{children}</div>
			{description && <Description>{description}</Description>}
			<FieldError>{errorMessage}</FieldError>
		</AriaRadioGroup>
	);
}
