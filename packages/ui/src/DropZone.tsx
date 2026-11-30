import { type ReactNode, createContext, useContext } from 'react';
import { ButtonContext } from 'react-aria-components/Button';
import { composeRenderProps } from 'react-aria-components/composeRenderProps';
import { DropZone as AriaDropZone, type DropZoneProps as AriaDropZoneProps, Text } from 'react-aria-components/DropZone';
import { FileTrigger as AriaFileTrigger, type FileTriggerProps } from 'react-aria-components/FileTrigger';
import type { DragTypes, DropOperation } from 'react-aria-components/GridList';
import { focusRing, tv } from './tv.js';

export { type FileTriggerProps } from 'react-aria-components/FileTrigger';
export { isFileDropItem } from 'react-aria-components/useDrop';

// A FileTrigger in a DropZone offers the same types the zone takes
const AcceptedContext = createContext<string[] | undefined>(undefined);

/** Opens the file picker from the Button inside it. In a DropZone, it takes the zone's acceptedFileTypes unless given its own */
export function FileTrigger(props: FileTriggerProps) {
	const accepted = useContext(AcceptedContext);
	return <AriaFileTrigger acceptedFileTypes={accepted} {...props} />;
}

// Relative, so React Aria's hidden drop button stays inside. Otherwise focusing it can scroll the whole page. Its states
// are React Aria's data attributes. Focus is on that hidden button, the first thing in the zone, so before React Aria
// hydrates, the ring shows for that button's own :focus-visible, and not for a FileTrigger's button beside it
export const dropZone = tv({
	extend: focusRing,
	base: 'has-[>span:first-child>button:focus-visible]:not-data-focused:outline-2 data-disabled:text-muted [:where(&)]:relative',
	variants: {
		variant: {
			dashed: [
				'flex flex-col items-center justify-center gap-3 rounded-(--drop-zone-radius) border border-dashed border-bleed/16 p-(--drop-zone-padding) text-center font-(family-name:--typeface-body) text-label text-(color:--drop-zone-text,var(--color-muted)) transition-colors duration-fast ease-standard motion-reduce:transition-none',
				'data-drop-target:border-solid data-drop-target:border-(color:--drop-zone-target,var(--color-ink)) data-drop-target:bg-bleed/4 data-drop-target:text-(color:--drop-zone-target,var(--color-ink))',
			],
			// A quiet zone fills its panel, so its rings sit inside the edges rather than outside, where they'd be cut off
			quiet: 'data-focus-visible:-outline-offset-8 has-[>span:first-child>button:focus-visible]:not-data-focused:-outline-offset-8 data-[show-focus]:-outline-offset-8 data-drop-target:outline-2 data-drop-target:-outline-offset-8 data-drop-target:outline-dashed',
		},
	},
	defaultVariants: {
		variant: 'dashed',
	},
});

export interface DropZoneProps extends AriaDropZoneProps {
	/** Dashed, a box that says it takes files, or quiet, for a panel or canvas that shows it's taking them only as they're dragged over */
	variant?: 'dashed' | 'quiet';
	/** What to drop here, shown in the zone and read out for its drop button. A quiet zone takes an aria-label instead */
	label?: ReactNode;
	/** The types it takes, as an input's accept has them: image/png, image/* or .pdf. A drag of anything else isn't
	 * taken, and a FileTrigger inside offers only these */
	acceptedFileTypes?: string[];
}

/** Somewhere to drop files, or paste them from its drop button. A FileTrigger inside offers the file picker too */
export function DropZone({ variant, label, acceptedFileTypes, ...props }: DropZoneProps) {
	// A drag only says what type each file is, image/png say, so an extension such as .pdf can't be checked until the
	// drop. With one in the list, any drag is taken
	const types = acceptedFileTypes?.some((type) => type.startsWith('.')) ? undefined : acceptedFileTypes;
	const getDropOperation = props.getDropOperation ?? (types ? (dragTypes: DragTypes, allowed: DropOperation[]) => (dragTypes.has(types) ? allowed[0] : 'cancel') : undefined);
	return (
		<AriaDropZone {...props} getDropOperation={getDropOperation} className={composeRenderProps(props.className, (className) => dropZone({ variant, className }))}>
			{composeRenderProps(props.children, (children) => (
				<AcceptedContext.Provider value={acceptedFileTypes}>
					{/* A quiet zone has no visible label, and an empty one would still be read out */}
					{variant !== 'quiet' && label != null && label !== '' && <Text slot="label">{label}</Text>}
					{/* Disabled, the zone disables the buttons in it too, such as a FileTrigger's */}
					{props.isDisabled ? <ButtonContext.Provider value={{ isDisabled: true }}>{children}</ButtonContext.Provider> : children}
				</AcceptedContext.Provider>
			))}
		</AriaDropZone>
	);
}
