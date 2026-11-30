import { Group } from 'react-aria-components/Group';
import { Button, Input, SearchField as AriaSearchField, type SearchFieldProps as AriaSearchFieldProps } from 'react-aria-components/SearchField';
import { boxField, boxLabel, Description, FieldError, type FieldTextProps, Label, readOnly } from './Field.js';
import { Cross, MagnifyingGlass } from './glyphs.js';
import { composeClassName, tv } from './tv.js';

// Sized like a text field, with the glass at its start and the clear button inside, as the combo box has its button.
// The clear button goes while it's empty, so the placeholder has its room, and a placeholder that still doesn't fit
// ends in an ellipsis rather than being cut. The box rings and answers to the field's states as a combo box's does
const searchField = tv({
	slots: {
		group: [
			'flex items-center rounded-(--field-radius) bg-(--field-fill,var(--color-raised)) [--bleed:var(--raised-bleed)] pr-1 pl-2.5 shadow-raised [--shadow-raised-color:var(--field-shadow)] outline-offset-2 outline-(color:--field-focus-ring,var(--color-ink)) forced-colors:outline-[Highlight] in-data-[show-focus]:outline-2',
			readOnly,
			'outline-0 data-focus-within:outline-2 focus-within:outline-2',
			'group-data-invalid/field:outline-danger group-data-invalid/field:group-not-data-disabled/field:not-in-data-readonly:shadow-invalid forced-colors:group-data-invalid/field:outline-1 forced-colors:group-data-invalid/field:outline-[Mark]',
			'group-data-disabled/field:not-in-data-readonly:bg-bleed/12 group-data-disabled/field:not-in-data-readonly:shadow-none',
		],
		glass: 'size-4 shrink-0 fill-none stroke-current stroke-[1.5] text-muted',
		input: 'min-w-0 flex-1 appearance-none bg-transparent py-(--field-padding-y) pl-1.5 font-(family-name:--typeface-body) text-control text-ellipsis text-(color:--field-text,var(--color-ink)) outline-none placeholder:text-(color:--field-placeholder,var(--color-muted)) [&::-webkit-search-cancel-button]:hidden group-data-disabled/field:text-muted forced-colors:group-data-disabled/field:text-[GrayText]',
		clear: 'flex shrink-0 cursor-default items-center justify-center rounded-sm p-1 text-muted outline-0 data-hovered:not-data-pressed:bg-bleed/4 hover:enabled:not-data-pressed:bg-bleed/4 data-pressed:bg-bleed/12 group-data-empty/field:hidden',
	},
});

const slots = searchField();

export interface SearchFieldProps extends AriaSearchFieldProps, FieldTextProps {
	placeholder?: string;
}

/** A field to search with, and a button that clears it. Escape clears it too, and Enter calls onSubmit */
export function SearchField({ label, description, errorMessage, placeholder, ...props }: SearchFieldProps) {
	return (
		<AriaSearchField {...props} className={composeClassName(props.className, boxField)}>
			{label && <Label className={boxLabel}>{label}</Label>}
			<Group className={slots.group()}>
				<MagnifyingGlass className={slots.glass()} />
				<Input placeholder={placeholder} className={slots.input()} />
				<Button className={slots.clear()}>
					<Cross />
				</Button>
			</Group>
			{description && <Description>{description}</Description>}
			<FieldError>{errorMessage}</FieldError>
		</AriaSearchField>
	);
}
