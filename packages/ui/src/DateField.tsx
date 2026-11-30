import { DateField as AriaDateField, type DateFieldProps as AriaDateFieldProps, DateInput, type DateInputProps, DateSegment, type DateValue } from 'react-aria-components/DateField';
import { TimeField as AriaTimeField, type TimeFieldProps as AriaTimeFieldProps, type TimeValue } from 'react-aria-components/TimeField';
import { boxField, boxLabel, Description, FieldError, type FieldTextProps, Label, readOnly } from './Field.js';
import { composeClassName, tv } from './tv.js';

// The box a date sits in, sized and lifted like a text field. Each segment pads 2px for its focus fill, so the box pads
// 10px rather than 12px and the digits line up with a text field's text. A date picker's button sits in it too. It
// rings while focus is in it, and answers to the states React Aria sets on it, as a combo box's box does
export const dateInput = tv({
	base: [
		'flex w-full min-w-0 items-center rounded-(--field-radius) bg-(--field-fill,var(--color-raised)) [--bleed:var(--raised-bleed)] px-[calc(var(--field-padding-x)-2px)] py-(--field-padding-y) font-(family-name:--typeface-body) text-control text-(color:--field-text,var(--color-ink)) shadow-raised [--shadow-raised-color:var(--field-shadow)] outline-offset-2 outline-(color:--field-focus-ring,var(--color-ink)) forced-colors:outline-[Highlight] in-data-[show-focus]:outline-2',
		readOnly,
		'outline-0 data-focus-within:outline-2 focus-within:outline-2',
		'data-invalid:outline-danger data-invalid:not-data-disabled:not-in-data-readonly:shadow-invalid',
		'data-disabled:not-in-data-readonly:bg-bleed/12 data-disabled:text-muted data-disabled:not-in-data-readonly:shadow-none',
	],
});

// One part of a date, such as the day or the year, which the arrow keys and typing change. Tabular figures keep the
// field from shifting as the numbers change. The literals between them, such as the slashes, stay muted. Each keeps its
// spaces, as a space alone in a flex row would collapse. Focused, it's filled, by React Aria's data-focused or the
// browser's own :focus, which are the same, and the fill's ink wins over a placeholder's grey
export const dateSegment = tv({
	base: [
		'rounded-sm whitespace-pre tabular-nums caret-transparent outline-0 forced-color-adjust-none',
		'data-placeholder:not-data-focused:not-focus:text-(color:--field-placeholder,var(--color-muted))',
		'data-focused:bg-highlight data-focused:text-ink forced-colors:data-focused:bg-[Highlight] forced-colors:data-focused:text-[HighlightText]',
		'focus:bg-highlight focus:text-ink forced-colors:focus:bg-[Highlight] forced-colors:focus:text-[HighlightText]',
	],
	variants: {
		isLiteral: {
			false: 'px-0.5',
			true: 'px-0 text-muted',
		},
	},
});

/** A date input's segments, for a field or picker to put in its box */
export function DateSegments(props: Omit<DateInputProps, 'children'>) {
	return (
		<DateInput {...props}>
			{(segment) => <DateSegment segment={segment} className={dateSegment({ isLiteral: segment.type === 'literal' })} />}
		</DateInput>
	);
}

export interface DateFieldProps<T extends DateValue> extends AriaDateFieldProps<T>, FieldTextProps {}

/**
 * A date typed a part at a time, in the order the user’s locale writes it, so dd/mm/yyyy in the UK. Give it a
 * CalendarDate from @internationalized/date, or a CalendarDateTime with a granularity of minute to take a time too
 */
export function DateField<T extends DateValue>({ label, description, errorMessage, ...props }: DateFieldProps<T>) {
	return (
		<AriaDateField {...props} className={composeClassName(props.className, boxField)}>
			{label && <Label className={boxLabel}>{label}</Label>}
			<DateSegments className={dateInput()} />
			{description && <Description>{description}</Description>}
			<FieldError>{errorMessage}</FieldError>
		</AriaDateField>
	);
}

export interface TimeFieldProps<T extends TimeValue> extends AriaTimeFieldProps<T>, FieldTextProps {}

/** A time of day typed a part at a time, on the user’s 12 or 24 hour clock unless hourCycle sets one */
export function TimeField<T extends TimeValue>({ label, description, errorMessage, ...props }: TimeFieldProps<T>) {
	return (
		<AriaTimeField {...props} className={composeClassName(props.className, boxField)}>
			{label && <Label className={boxLabel}>{label}</Label>}
			<DateSegments className={dateInput()} />
			{description && <Description>{description}</Description>}
			<FieldError>{errorMessage}</FieldError>
		</AriaTimeField>
	);
}
