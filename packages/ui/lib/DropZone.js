import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { createContext, useContext } from 'react';
import { ButtonContext } from 'react-aria-components/Button';
import { composeRenderProps } from 'react-aria-components/composeRenderProps';
import { DropZone as AriaDropZone, Text } from 'react-aria-components/DropZone';
import { FileTrigger as AriaFileTrigger } from 'react-aria-components/FileTrigger';
import { focusRing, tv } from './tv.js';
export {} from 'react-aria-components/FileTrigger';
export { isFileDropItem } from 'react-aria-components/useDrop';
// A FileTrigger in a DropZone offers the same types the zone takes
const AcceptedContext = createContext(undefined);
/** Opens the file picker from the Button inside it. In a DropZone, it takes the zone's acceptedFileTypes unless given its own */
export function FileTrigger(props) {
    const accepted = useContext(AcceptedContext);
    return _jsx(AriaFileTrigger, { acceptedFileTypes: accepted, ...props });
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
/** Somewhere to drop files, or paste them from its drop button. A FileTrigger inside offers the file picker too */
export function DropZone({ variant, label, acceptedFileTypes, ...props }) {
    // A drag only says what type each file is, image/png say, so an extension such as .pdf can't be checked until the
    // drop. With one in the list, any drag is taken
    const types = acceptedFileTypes?.some((type) => type.startsWith('.')) ? undefined : acceptedFileTypes;
    const getDropOperation = props.getDropOperation ?? (types ? (dragTypes, allowed) => (dragTypes.has(types) ? allowed[0] : 'cancel') : undefined);
    return (_jsx(AriaDropZone, { ...props, getDropOperation: getDropOperation, className: composeRenderProps(props.className, (className) => dropZone({ variant, className })), children: composeRenderProps(props.children, (children) => (_jsxs(AcceptedContext.Provider, { value: acceptedFileTypes, children: [variant !== 'quiet' && label != null && label !== '' && _jsx(Text, { slot: "label", children: label }), props.isDisabled ? _jsx(ButtonContext.Provider, { value: { isDisabled: true }, children: children }) : children] }))) }));
}
