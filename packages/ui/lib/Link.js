import { jsx as _jsx } from "react/jsx-runtime";
import { composeRenderProps } from 'react-aria-components/composeRenderProps';
import { Link as AriaLink } from 'react-aria-components/Link';
import { focusRing, tv } from './tv.js';
// Its states are React Aria's data attributes. Until React Aria hydrates, the browser's own :hover stands in, on a link
// that isn't disabled, as React Aria doesn't hover one that is
export const link = tv({
    extend: focusRing,
    base: [
        'rounded-sm text-ink underline decoration-(color:--underline) underline-offset-(--link-underline-offset) [--underline:var(--link-underline,color-mix(in_oklab,var(--color-ink)_32%,transparent))] transition-[text-decoration-color] duration-fast ease-standard motion-reduce:transition-none',
        'data-hovered:[--underline:var(--link-hover-underline,var(--color-ink))] hover:not-data-disabled:[--underline:var(--link-hover-underline,var(--color-ink))]',
        'data-current:font-(--weight-medium) data-current:no-underline',
        'data-disabled:text-muted data-disabled:no-underline',
    ],
});
/** A link to another page, or a place on this one. aria-current="page" marks the page you’re on */
export function Link(props) {
    return _jsx(AriaLink, { ...props, className: composeRenderProps(props.className, (className) => link({ className })) });
}
