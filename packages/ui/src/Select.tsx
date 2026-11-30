import type { ReactNode } from 'react';
import { Button, Select as AriaSelect, type SelectProps as AriaSelectProps, SelectValue } from 'react-aria-components/Select';
import { boxField, boxLabel, Description, FieldError, type Size, type FieldTextProps, type FieldVariant, Label } from './Field.js';
import { ChevronDown } from './glyphs.js';
import { ListBox } from './ListBox.js';
import { Popover } from './Popover.js';
import { composeClassName, focusRing, tv } from './tv.js';

// Looks like a text field, but it's a button, so its text is medium like a button's, and its ring shows for keyboard
// focus only. The chevron sits 8px in, as a circle button's icon does. React Aria marks the select invalid, on its
// field, and the button disabled. Invalid, it has a red edge unless it's disabled too, as a text field does
export const selectTrigger = tv({
	extend: focusRing,
	base: [
		'flex w-full cursor-default items-center gap-2 rounded-(--field-radius) text-left font-(family-name:--typeface-body) text-control font-(--weight-medium) text-(color:--field-text,var(--color-ink)) [-webkit-tap-highlight-color:transparent] in-data-[show-focus]:outline-2',
		'group-data-invalid/field:not-data-disabled:shadow-invalid forced-colors:group-data-invalid/field:outline-1 forced-colors:group-data-invalid/field:outline-[Mark]',
		'data-disabled:text-muted data-disabled:shadow-none forced-colors:data-disabled:text-[GrayText]',
	],
	variants: {
		// As a text field's. Filled is already grey, so disabled goes lighter rather than darker
		variant: {
			raised: 'bg-(--field-fill,var(--color-raised)) shadow-raised [--shadow-raised-color:var(--field-shadow)] data-disabled:bg-bleed/12',
			filled: 'bg-bleed/8 shadow-none data-disabled:bg-bleed/4',
		},
		size: {
			medium: 'py-(--field-padding-y) pr-2',
			small: 'py-(--field-small-padding-y) pr-1.5',
		},
		// A swatch at the start sits as far in from the edge as from the top, as a colour picker's does, so it reads as
		// part of the field
		hasSwatch: {
			false: '',
			true: 'pl-2',
		},
	},
	compoundVariants: [
		{ hasSwatch: false, size: 'medium', class: 'pl-(--field-padding-x)' },
		{ hasSwatch: false, size: 'small', class: 'pl-(--field-small-padding-x)' },
	],
	defaultVariants: { variant: 'raised', size: 'medium' },
});

export interface SelectProps<T extends object, M extends 'single' | 'multiple' = 'single'> extends Omit<AriaSelectProps<T, M>, 'children'>, FieldTextProps {
	items?: Iterable<T>;
	/** ListBoxItems, or a function that makes one from each of items */
	children: ReactNode | ((item: T) => ReactNode);
	/** Raised, white with a lift, by default. Filled is flat and grey, for a dense panel of settings */
	variant?: FieldVariant;
	/** 32px tall, or 28px when small, as a button is */
	size?: Size;
	/** An icon before the value, as a button has, to say what a select with no label chooses */
	start?: ReactNode;
}

/** Picks one or more options from a list that opens below it */
export function Select<T extends object, M extends 'single' | 'multiple' = 'single'>({ label, description, errorMessage, items, children, variant, size, start, ...props }: SelectProps<T, M>) {
	return (
		<AriaSelect {...props} className={composeClassName(props.className, boxField)}>
			{label && <Label className={boxLabel}>{label}</Label>}
			<Button className={selectTrigger({ variant, size })}>
				{start && <span className="-ms-0.5 -me-0.5 flex shrink-0 items-center text-muted">{start}</span>}
				<SelectValue className="min-w-0 flex-1 truncate data-[placeholder]:text-(color:--field-placeholder,var(--color-muted))">{({ isPlaceholder, selectedText, defaultChildren }) => (isPlaceholder ? defaultChildren : selectedText)}</SelectValue>
				<ChevronDown className="size-4 shrink-0 fill-none stroke-current stroke-[1.5] text-muted" />
			</Button>
			{description && <Description>{description}</Description>}
			<FieldError>{errorMessage}</FieldError>
			<Popover className="max-w-[max(var(--trigger-width),20rem)] min-w-(--trigger-width)">
				<ListBox items={items}>{children}</ListBox>
			</Popover>
		</AriaSelect>
	);
}
