import type { ReactNode } from 'react';
import { Group } from 'react-aria-components/Group';
import { Button, Input, NumberField as AriaNumberField, type NumberFieldProps as AriaNumberFieldProps } from 'react-aria-components/NumberField';
import { boxField, boxLabel, Description, FieldError, type FieldTextProps, type Size, type FieldVariant, Label, readOnly } from './Field.js';
import { Dash, Plus } from './glyphs.js';
import { composeClassName, tv } from './tv.js';

// Sized like a text field, with its steppers inside as the combo box has its button. The box rings and answers to the
// field's states as a combo box's does, so it works for a ColorField's box too, which is a field of its own
export const numberField = tv({
	slots: {
		group: [
			'flex items-center rounded-(--field-radius) outline-offset-2 outline-(color:--field-focus-ring,var(--color-ink)) forced-colors:outline-[Highlight] in-data-[show-focus]:outline-2',
			readOnly,
			'outline-0 data-focus-within:outline-2 focus-within:outline-2',
			'group-data-invalid/field:outline-danger group-data-invalid/field:group-not-data-disabled/field:not-in-data-readonly:shadow-invalid forced-colors:group-data-invalid/field:outline-1 forced-colors:group-data-invalid/field:outline-[Mark]',
			'group-data-disabled/field:not-in-data-readonly:shadow-none',
		],
		input: 'min-w-0 flex-1 bg-transparent font-(family-name:--typeface-body) text-control text-(color:--field-text,var(--color-ink)) tabular-nums outline-none placeholder:text-(color:--field-placeholder,var(--color-muted)) group-data-disabled/field:text-muted forced-colors:group-data-disabled/field:text-[GrayText]',
		start: 'flex shrink-0 items-center text-muted',
		stepper: 'flex shrink-0 cursor-default items-center justify-center rounded-sm text-muted outline-0 data-disabled:text-bleed/24 data-hovered:not-data-pressed:bg-bleed/4 hover:enabled:not-data-pressed:bg-bleed/4 data-pressed:bg-bleed/12',
	},
	variants: {
		// As a text field's. Raised tints its steppers' hover from white's bleed, and filled keeps the layer's. Filled is
		// already grey, so disabled goes lighter rather than darker
		variant: {
			raised: { group: 'bg-(--field-fill,var(--color-raised)) [--bleed:var(--raised-bleed)] shadow-raised [--shadow-raised-color:var(--field-shadow)] group-data-disabled/field:not-in-data-readonly:bg-bleed/12' },
			filled: { group: 'bg-bleed/8 shadow-none group-data-disabled/field:not-in-data-readonly:bg-bleed/4' },
		},
		// As a text field's: 32px, or 28px when small
		size: {
			// The icon is 2px nearer the edge than text would be, as a text field's is, and follows the field's padding
			medium: { input: 'py-(--field-padding-y)', start: 'ps-[calc(var(--field-padding-x)-2px)]', stepper: 'p-1' },
			small: { input: 'py-(--field-small-padding-y)', start: 'ps-[calc(var(--field-small-padding-x)-2px)]', stepper: 'p-0.5' },
		},
		// Room at the end for the steppers. A colour field's box, which has none, keeps its own
		hasSteppers: {
			true: { group: 'pe-1' },
			false: '',
		},
		// Before the number, the field's padding, or less beside an icon at its start. A colour field sets its own
		lead: {
			padding: '',
			icon: { input: 'ps-1.5' },
			none: '',
		},
	},
	compoundVariants: [
		{ lead: 'padding', size: 'medium', class: { input: 'ps-(--field-padding-x)' } },
		{ lead: 'padding', size: 'small', class: { input: 'ps-(--field-small-padding-x)' } },
	],
	defaultVariants: { variant: 'raised', size: 'medium', hasSteppers: true, lead: 'padding' },
});

export interface NumberFieldProps extends AriaNumberFieldProps, FieldTextProps {
	placeholder?: string;
	/** Raised, white with a lift, by default. Filled is flat and grey, for a dense panel of settings */
	variant?: FieldVariant;
	/** 32px tall, or 28px when small, as a button is */
	size?: Size;
	/** An icon before the number, as a button has, to say what a field with no label counts */
	start?: ReactNode;
}

/** A number, typed or stepped. The arrow keys and its buttons move it by step, within minValue and maxValue, and formatOptions shows it as a percentage, currency or unit */
export function NumberField({ label, description, errorMessage, placeholder, variant, size, start, ...props }: NumberFieldProps) {
	const slots = numberField({ variant, size, lead: start ? 'icon' : 'padding' });
	return (
		<AriaNumberField {...props} className={composeClassName(props.className, boxField)}>
			{label && <Label className={boxLabel}>{label}</Label>}
			<Group className={slots.group()}>
				{start && <span className={slots.start()}>{start}</span>}
				<Input placeholder={placeholder} className={slots.input()} />
				<Button slot="decrement" className={slots.stepper()}>
					<Dash />
				</Button>
				<Button slot="increment" className={slots.stepper()}>
					<Plus />
				</Button>
			</Group>
			{description && <Description>{description}</Description>}
			<FieldError>{errorMessage}</FieldError>
		</AriaNumberField>
	);
}
