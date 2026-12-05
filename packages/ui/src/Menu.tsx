import { createContext, useContext } from 'react';
import { composeRenderProps } from 'react-aria-components/composeRenderProps';
import { Menu as AriaMenu, MenuItem as AriaMenuItem, type MenuItemProps as AriaMenuItemProps, type MenuProps as AriaMenuProps, MenuSection as AriaMenuSection, type MenuSectionProps, Separator, type SeparatorProps, SubmenuTrigger as AriaSubmenuTrigger, type SubmenuTriggerProps } from 'react-aria-components/Menu';
import { Check, ChevronRight } from './glyphs.js';
import { KeyboardVariantContext } from './Keyboard.js';
import { option, section, truncateText } from './ListBox.js';
import { Popover, type PopoverProps } from './Popover.js';
import { composeClassName, tv } from './tv.js';

export { MenuTrigger } from 'react-aria-components/Menu';
export type { MenuSectionProps, SubmenuTriggerProps };

// Marks a Menu opened by SubmenuTrigger so its Popover sits flush against the parent menu rather than 8px away
const IsSubmenuContext = createContext(false);

export function SubmenuTrigger(props: SubmenuTriggerProps) {
	return (
		<IsSubmenuContext.Provider value={true}>
			<AriaSubmenuTrigger {...props} />
		</IsSubmenuContext.Provider>
	);
}

export interface MenuProps<T> extends AriaMenuProps<T> {
	placement?: PopoverProps['placement'];
}

/** A menu of actions, opened by the Button beside it in a MenuTrigger */
export function Menu<T extends object>({ placement, ...props }: MenuProps<T>) {
	const isSubmenu = useContext(IsSubmenuContext);
	return (
		<Popover placement={placement} offset={isSubmenu ? -2 : undefined} crossOffset={isSubmenu ? -4 : undefined} className="min-w-52">
			<AriaMenu {...props} className={composeClassName(props.className, 'max-h-[inherit] overflow-auto p-(--option-list-padding) outline-0')} />
		</Popover>
	);
}

const menuItem = tv({
	base: option,
	variants: {
		variant: {
			default: 'text-(color:--option-text,var(--color-ink))',
			danger: 'text-danger',
		},
	},
	defaultVariants: { variant: 'default' },
});

export interface MenuItemProps extends AriaMenuItemProps {
	/** danger for an action that destroys something */
	variant?: 'danger';
}

export function MenuItem({ variant, ...props }: MenuItemProps) {
	const textValue = props.textValue ?? (typeof props.children === 'string' ? props.children : undefined);
	return (
		<AriaMenuItem {...props} textValue={textValue} className={composeRenderProps(props.className, (className) => menuItem({ variant, className }))}>
			{composeRenderProps(props.children, (children, { selectionMode, isSelected, hasSubmenu }) => (
				<>
					{/* A shortcut is plain text at the row's end, quieter than its name, as a menu on the Mac has it */}
					<KeyboardVariantContext.Provider value="plain">
						<span className="flex min-w-0 flex-1 items-center gap-2 group-data-[selected]:font-(--option-selected-font-weight) [&>kbd]:ms-auto [&>kbd]:shrink-0 [&>kbd]:ps-4">{truncateText(children)}</span>
					</KeyboardVariantContext.Provider>
					{/* At the end, as a Select's option has it, so a choice in a menu reads the same as one in a Select */}
					{selectionMode !== 'none' && isSelected && <Check />}
					{hasSubmenu && <ChevronRight className="size-4 shrink-0 fill-none stroke-current stroke-[1.5] text-muted" />}
				</>
			))}
		</AriaMenuItem>
	);
}

/** Menu items grouped under a Header, which goes first inside it */
export function MenuSection<T extends object>(props: MenuSectionProps<T>) {
	return <AriaMenuSection {...props} className={section({ className: props.className })} />;
}

export function MenuSeparator(props: SeparatorProps) {
	return <Separator {...props} className={['mx-3 my-1.5 border-b border-bleed/8', props.className].filter(Boolean).join(' ')} />;
}
