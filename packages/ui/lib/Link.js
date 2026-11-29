import { jsx as _jsx } from "react/jsx-runtime";
import { composeRenderProps } from 'react-aria-components/composeRenderProps';
import { Link as AriaLink } from 'react-aria-components/Link';
import { focusRing, tv } from './tv.js';
export const link = tv({
    extend: focusRing,
    base: 'rounded-sm text-ink underline decoration-(color:--underline) underline-offset-(--link-underline-offset) [--underline:var(--link-underline,color-mix(in_oklab,var(--color-ink)_32%,transparent))] transition-[text-decoration-color] duration-fast ease-standard motion-reduce:transition-none',
    variants: {
        isHovered: {
            true: '[--underline:var(--link-hover-underline,var(--color-ink))]',
        },
        isCurrent: {
            true: 'font-(--weight-medium) no-underline',
        },
        isDisabled: {
            true: 'text-muted no-underline',
        },
    },
});
/** A link to another page, or a place on this one. aria-current="page" marks the page you’re on */
export function Link(props) {
    return _jsx(AriaLink, { ...props, className: composeRenderProps(props.className, (className, state) => link({ ...state, className })) });
}
