import { jsx as _jsx } from "react/jsx-runtime";
import { Header as AriaHeader } from 'react-aria-components/Header';
import { tv } from './tv.js';
export const header = tv({
    base: 'px-3 pb-1 font-(family-name:--typeface-mono) text-label text-muted',
    variants: {
        // In a navigation tree the section's own gap sits above it, so it has none of its own
        isInTree: {
            false: 'pt-2',
            true: 'block',
        },
    },
});
/** A section’s heading, as the first thing in a ListBoxSection or MenuSection */
export function Header(props) {
    return _jsx(AriaHeader, { ...props, className: header({ className: props.className }) });
}
