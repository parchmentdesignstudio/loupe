import type { ReactNode } from 'react';
import { Checkbox as AriaCheckbox, type CheckboxProps } from 'react-aria-components/Checkbox';
import { CheckboxGroup as AriaCheckboxGroup, type CheckboxGroupProps as AriaCheckboxGroupProps } from 'react-aria-components/CheckboxGroup';
import { composeRenderProps } from 'react-aria-components/composeRenderProps';
import { Description, FieldError, type FieldTextProps, Label } from './Field.js';
import { composeClassName, focusRing, tv } from './tv.js';

// A choice and its label. The label is part of what's pressed, so it's a large target
// Positioned, so React Aria's hidden input stays inside the label. Otherwise focusing it can scroll the whole page. It's
// relative at no weight, so a className that places it, as a grid list's tile does at its corner, wins. The box
// centres on the label's first line, so it stays put when the label wraps. React Aria sets each state on the label, as a
// data attribute, and the box, dot or track inside answers to it through the label's group, choice, so a checkbox in a
// list's or table's row doesn't take the row's states for its own. Disabled, it's muted rather than faded, as a
// disabled button is, with each control going flat
export const choice = tv({
	base: 'group group/choice flex cursor-default items-start font-(family-name:--typeface-body) text-control text-ink [-webkit-tap-highlight-color:transparent] data-disabled:text-muted forced-colors:data-disabled:text-[GrayText] [:where(&)]:relative',
	variants: {
		// Before its label, or at the end of the row, after it, as a switch in a group is, so the label leads and the
		// controls line up down the far side, however long the labels
		placement: {
			start: 'gap-2',
			end: 'flex-row-reverse justify-between gap-4',
		},
		// A row of its own pads it, as a list's or table's does a checkbox that chooses the row, and a group a switch
		isInRow: {
			false: 'py-1',
			true: '',
		},
	},
	defaultVariants: { placement: 'start' },
});

/** The ring a choice's box, dot or track shows for keyboard focus on its label. Until React Aria hydrates, it shows for
 * the browser's own :focus-visible on the hidden input inside, which gives way once React Aria marks the choice focused,
 * as every control's ring does */
export const choiceRing = 'group-data-focus-visible/choice:outline-2 group-has-focus-visible/choice:group-not-data-focused/choice:outline-2';

// The box stays white whether it's ticked or not, and the tick draws itself in, so the mark alone says it's chosen.
// It rings for data-show-focus on the checkbox, its parent, and not on a list or table row the checkbox sits in, which
// rings itself. Invalid, it's red, unless it's disabled as well, when it goes flat and grey as any disabled one does
export const checkboxBox = tv({
	extend: focusRing,
	base: [
		'my-[calc((1lh-1rem)/2)] flex size-4 shrink-0 items-center justify-center rounded-(--checkbox-radius) bg-(--checkbox-fill,var(--color-raised)) text-(color:--checkbox-mark,var(--color-ink)) shadow-raised [--shadow-raised-color:var(--checkbox-shadow)] transition-[scale] duration-fast ease-standard forced-colors:border forced-colors:border-[ButtonText] motion-reduce:transition-none [[data-show-focus]>&]:outline-2',
		choiceRing,
		'group-data-pressed/choice:scale-(--checkbox-press-scale)',
		'group-data-invalid/choice:group-not-data-disabled/choice:text-danger group-data-invalid/choice:group-not-data-disabled/choice:shadow-invalid forced-colors:group-data-invalid/choice:group-not-data-disabled/choice:border-[Mark]',
		'group-data-disabled/choice:bg-bleed/12 group-data-disabled/choice:text-muted group-data-disabled/choice:shadow-none forced-colors:group-data-disabled/choice:border-[GrayText] forced-colors:group-data-disabled/choice:text-[GrayText]',
	],
});

const box = checkboxBox();

// The tick comes into focus as it grows from three-quarters size, and goes quicker than it came, while the checkbox is
// neither ticked nor mixed. It's drawn on a 16px grid at 12px, so its stroke of 2 shows as 1.5px
const mark = [
	'size-3 shrink-0 fill-none stroke-current stroke-2 transition-[scale,opacity,filter] duration-200 ease-standard motion-reduce:transition-none',
	'group-not-data-selected/choice:group-not-data-indeterminate/choice:scale-75 group-not-data-selected/choice:group-not-data-indeterminate/choice:opacity-0 group-not-data-selected/choice:group-not-data-indeterminate/choice:blur-[3px]',
	'group-not-data-selected/choice:group-not-data-indeterminate/choice:duration-100 group-not-data-selected/choice:group-not-data-indeterminate/choice:ease-exit',
].join(' ');

/** A checkbox with its label as children. isIndeterminate shows a dash, for a parent of others that are mixed */
export type { CheckboxProps };

export function Checkbox(props: CheckboxProps) {
	return (
		<AriaCheckbox {...props} className={composeRenderProps(props.className, (className) => choice({ isInRow: props.slot === 'selection', className }))}>
			{composeRenderProps(props.children, (children, { isIndeterminate }) => (
				<>
					<span className={box}>
						{/* One svg for the tick and the dash, so going from none to some chosen animates as going to all does */}
						<svg aria-hidden="true" viewBox="0 0 16 16" className={mark}>
							{isIndeterminate ? <path d="M4 8h8" strokeLinecap="round" /> : <path d="m3.5 8.5 3 3 6-7" strokeLinecap="round" strokeLinejoin="round" />}
						</svg>
					</span>
					{children}
				</>
			))}
		</AriaCheckbox>
	);
}

export interface CheckboxGroupProps extends Omit<AriaCheckboxGroupProps, 'children'>, FieldTextProps {
	children?: ReactNode;
}

/** Checkboxes under one label, sent as one field */
export function CheckboxGroup({ label, description, errorMessage, children, ...props }: CheckboxGroupProps) {
	return (
		<AriaCheckboxGroup {...props} className={composeClassName(props.className, 'flex flex-col gap-1.5')}>
			{label && <Label>{label}</Label>}
			<div className="flex flex-col">{children}</div>
			{description && <Description>{description}</Description>}
			<FieldError>{errorMessage}</FieldError>
		</AriaCheckboxGroup>
	);
}
