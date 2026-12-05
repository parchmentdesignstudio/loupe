import type { ReactNode } from 'react';
import { composeRenderProps } from 'react-aria-components/composeRenderProps';
import { Button, Tag as AriaTag, TagGroup as AriaTagGroup, type TagGroupProps as AriaTagGroupProps, TagList, type TagListProps, type TagProps, Text } from 'react-aria-components/TagGroup';
import { Description, type FieldTextProps, Label, field } from './Field.js';
import { Cross } from './glyphs.js';
import { focusRing, tv } from './tv.js';

export type { TagProps };

const group = tv({ base: 'flex flex-col gap-1.5' });

export interface TagGroupProps<T extends object> extends Omit<AriaTagGroupProps, 'children'>, Pick<TagListProps<T>, 'items' | 'children' | 'renderEmptyState'>, Omit<FieldTextProps, 'errorMessage'> {
	/** Shown under the tags, as a tag group isn't validated like a field */
	errorMessage?: ReactNode;
}

/** Tags under one label. selectionMode lets them be chosen, and onRemove gives each a remove button */
export function TagGroup<T extends object>({ label, description, errorMessage, items, children, renderEmptyState, ...props }: TagGroupProps<T>) {
	return (
		<AriaTagGroup {...props} className={group({ className: props.className })}>
			{label && <Label>{label}</Label>}
			<TagList items={items} renderEmptyState={renderEmptyState && ((state) => <span className="font-(family-name:--typeface-body) text-label text-muted">{renderEmptyState(state)}</span>)} className="flex flex-wrap gap-1.5 outline-0">
				{children}
			</TagList>
			{description && <Description>{description}</Description>}
			{errorMessage && (
				<Text slot="errorMessage" className={field().error()}>
					{errorMessage}
				</Text>
			)}
		</AriaTagGroup>
	);
}

// Its states are React Aria's data attributes. Only a tag that can be chosen or acted on takes the hover, which React
// Aria knows and nothing in the HTML says, so there's no :hover to stand in before it hydrates. Chosen, it takes
// Loupe's chosen tint and text, as ToggleButtonGroup does when several can be chosen, with a matching hairline edge
export const tag = tv({
	extend: focusRing,
	base: [
		'inline-flex max-w-full cursor-default items-center gap-1 rounded-(--tag-radius) bg-bleed/8 px-(--tag-padding-x) py-(--tag-padding-y) font-(family-name:--typeface-body) text-label leading-4 text-ink transition-[background-color,color,box-shadow,scale] duration-fast ease-standard [-webkit-tap-highlight-color:transparent] motion-reduce:transition-none',
		'data-hovered:not-data-selected:bg-bleed/12 data-pressed:scale-(--chip-press-scale) data-disabled:not-data-selected:text-muted data-allows-removing:pr-1',
		'data-selected:bg-(--tag-selected-fill,var(--color-chosen-tint)) data-selected:text-(color:--tag-selected-text,var(--color-on-chosen-tint)) data-selected:inset-ring data-selected:inset-ring-[color-mix(in_oklab,var(--tag-selected-text,var(--color-on-chosen-tint))_20%,transparent)]',
		'data-selected:data-hovered:bg-[color-mix(in_oklab,var(--tag-selected-fill,var(--color-chosen-tint)),var(--tag-selected-text,var(--color-on-chosen-tint))_8%)]',
		'data-selected:data-disabled:bg-bleed/12 data-selected:data-disabled:text-muted data-selected:data-disabled:inset-ring-bleed/12',
	],
});

// Tinted from the tag's own colour, so it suits a chosen tag as well. The hover gives way to the press, with the
// browser's own :hover standing in until React Aria hydrates
const remove = 'flex shrink-0 cursor-default items-center justify-center rounded-sm p-0.5 outline-0 data-hovered:not-data-pressed:bg-current/12 hover:enabled:not-data-pressed:bg-current/12 data-pressed:bg-current/24';

/** A tag with its text as children. In a group with onRemove, it ends with a button to remove it */
export function Tag(props: TagProps) {
	const textValue = props.textValue ?? (typeof props.children === 'string' ? props.children : undefined);
	return (
		<AriaTag {...props} textValue={textValue} className={composeRenderProps(props.className, (className) => tag({ className }))}>
			{composeRenderProps(props.children, (children, { allowsRemoving }) => (
				<>
					{children}
					{allowsRemoving && (
						<Button slot="remove" className={remove}>
							<Cross className="size-3 shrink-0 fill-none stroke-current stroke-2" />
						</Button>
					)}
				</>
			))}
		</AriaTag>
	);
}
