import { composeRenderProps } from 'react-aria-components/composeRenderProps';
import { ListBox as AriaListBox, ListBoxItem as AriaListBoxItem, type ListBoxItemProps, type ListBoxProps, ListBoxSection as AriaListBoxSection, type ListBoxSectionProps } from 'react-aria-components/ListBox';
import { Children, type ReactNode } from 'react';
import { Check } from './glyphs.js';

export type { ListBoxItemProps, ListBoxProps, ListBoxSectionProps };
import { composeClassName, tv } from './tv.js';

/** A list of options, as in a select or combo box */
export function ListBox<T extends object>(props: ListBoxProps<T>) {
	return <AriaListBox {...props} className={composeClassName(props.className, 'max-h-[inherit] overflow-auto p-(--option-list-padding) outline-0')} />;
}

// One option in a list or menu. Keyboard and pointer both move the highlight, so focus shows as a fill, which a press
// deepens. The focus is React Aria's data-focused alone: in a combo box it marks the option the arrow keys are on while
// the field keeps the browser's focus, so :focus wouldn't follow it, and an option does nothing before hydration anyway.
// This is all but its text's colour, which a menu's item sets by its variant
export const option = [
	'group flex cursor-default items-center gap-3 rounded-(--option-radius) px-(--option-padding-x) py-(--option-padding-y) font-(family-name:--typeface-body) text-control outline-0 select-none forced-color-adjust-none',
	'data-focused:not-data-pressed:bg-bleed/8 forced-colors:data-focused:bg-[Highlight] forced-colors:data-focused:text-[HighlightText] data-pressed:bg-bleed/12',
	'data-disabled:text-muted',
];

export const listBoxItem = tv({
	base: [...option, 'text-(color:--option-text,var(--color-ink))'],
});

// Text runs straight in a flex row can't take an ellipsis, so each gets a span that can, beside any icon
export function truncateText(children: ReactNode) {
	return Children.map(children, (child) => (typeof child === 'string' || typeof child === 'number' ? <span className="min-w-0 truncate">{child}</span> : child));
}

/** An option with its text as children. It's ticked when selected */
export function ListBoxItem(props: ListBoxItemProps) {
	const textValue = props.textValue ?? (typeof props.children === 'string' ? props.children : undefined);
	return (
		<AriaListBoxItem {...props} textValue={textValue} className={composeRenderProps(props.className, (className) => listBoxItem({ className }))}>
			{composeRenderProps(props.children, (children, { isSelected }) => (
				<>
					<span className="flex min-w-0 flex-1 items-center gap-2 group-data-[selected]:font-(--option-selected-font-weight)">{truncateText(children)}</span>
					{isSelected && <Check />}
				</>
			))}
		</AriaListBoxItem>
	);
}

// Shared by list box and menu sections
export const section = tv({
	base: 'not-first:mt-1.5 not-first:border-t not-first:border-bleed/8 not-first:pt-1.5',
});

/** Options grouped under a Header, which goes first inside it */
export function ListBoxSection<T extends object>(props: ListBoxSectionProps<T>) {
	return <AriaListBoxSection {...props} className={section({ className: props.className })} />;
}
