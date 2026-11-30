import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Children, isValidElement, useLayoutEffect, useRef, useState } from 'react';
import { Breadcrumb as AriaBreadcrumb, Breadcrumbs as AriaBreadcrumbs, Link as AriaLink } from 'react-aria-components/Breadcrumbs';
import { composeRenderProps } from 'react-aria-components/composeRenderProps';
import { Button, button } from './Button.js';
import { Ellipsis } from './glyphs.js';
import { Menu, MenuItem, MenuTrigger } from './Menu.js';
import { focusRing, tv } from './tv.js';
export const breadcrumbs = tv({
    // It takes the rest of its bar, and is relative, so what's measured inside it sits in it, both at no weight, as where
    // it sits is the page's: a className that places or sizes it wins
    base: 'flex min-w-0 font-(family-name:--typeface-body) text-control font-(--breadcrumbs-font-weight) text-(color:--breadcrumbs-text,var(--color-muted)) [:where(&)]:relative [:where(&)]:flex-1',
});
// The page you're on gives way first, so it's the one that truncates when there's no room. React Aria marks it
// data-current, as the copies measured for the trail are marked by hand
export const breadcrumb = tv({
    base: 'flex items-center gap-1.5 data-current:min-w-0 data-current:text-(color:--breadcrumbs-current-text,var(--color-ink)) not-data-current:shrink-0',
});
// Hovered, a crumb's link is ink, by React Aria's data-hovered or, until it hydrates, the browser's own :hover on one
// that isn't disabled
const crumbLink = tv({
    extend: focusRing,
    base: 'min-w-0 truncate rounded-sm transition-colors duration-fast ease-standard motion-reduce:transition-none in-data-[show-focus]:outline-2 data-hovered:text-(color:--breadcrumbs-current-text,var(--color-ink)) hover:not-data-disabled:text-(color:--breadcrumbs-current-text,var(--color-ink)) data-disabled:text-muted',
});
// Smaller than the 16px chevron in glyphs, so it sits between words without competing with them
const Separator = () => (_jsx("svg", { "aria-hidden": "true", viewBox: "0 0 8 8", className: "size-2 shrink-0 fill-none stroke-current stroke-1 opacity-48", children: _jsx("path", { d: "M2.75 1.5 5.25 4 2.75 6.5", strokeLinecap: "round", strokeLinejoin: "round" }) }));
/** One step in a trail of Breadcrumbs. The last is the page you’re on, so it’s text rather than a link */
export function Breadcrumb({ href, children, ...props }) {
    return (_jsx(AriaBreadcrumb, { ...props, className: composeRenderProps(props.className, (className) => breadcrumb({ className })), children: ({ isCurrent }) => (_jsxs(_Fragment, { children: [isCurrent ? (_jsx("span", { "aria-current": "page", className: "min-w-0 truncate", children: children })) : href ? (_jsx(AriaLink, { href: href, className: crumbLink(), children: children })) : (_jsx("span", { className: "truncate", children: children })), !isCurrent && _jsx(Separator, {})] })) }));
}
/**
 * The crumbs to hide, as how many after the first, so the trail fits the room it has. It keeps the first and as many
 * from the end as fit, with the ellipsis between them, and always keeps the last. Each width includes its separator
 */
export function crumbsToHide(widths, ellipsis, gap, room, maxVisible = Infinity) {
    const count = widths.length;
    if (count <= 2)
        return 0;
    const limit = Math.max(2, maxVisible);
    // A crumb hidden with CSS, such as the first on phones, takes no room and no gap
    const length = (shown) => {
        const present = shown.filter((width) => width > 0);
        return present.reduce((sum, width) => sum + width, 0) + gap * Math.max(0, present.length - 1);
    };
    // Half a pixel of slack, as widths round differently from one measure to the next
    const fits = (shown) => length(shown) <= room + 0.5;
    if (count <= limit && fits(widths))
        return 0;
    for (let hidden = Math.max(1, count - limit); hidden < count - 2; hidden++) {
        if (fits([widths[0], ellipsis, ...widths.slice(hidden + 1)]))
            return hidden;
    }
    return count - 2;
}
/**
 * Where a page sits in a site, as a trail of links up to it. It fills the width it’s given, and when the trail won’t fit,
 * the crumbs in the middle fold into an ellipsis that opens a menu of them
 */
export function Breadcrumbs({ children, maxVisible, className, 'aria-label': label = 'Breadcrumbs', ...props }) {
    const crumbs = Children.toArray(children).filter((child) => isValidElement(child));
    const navRef = useRef(null);
    const trailRef = useRef(null);
    const ellipsisRef = useRef(null);
    const [measured, setMeasured] = useState(0);
    // Measures a hidden copy of the whole trail rather than what's shown, so folding never changes what's measured and
    // can't loop. ResizeObserver re-measures when the container or trail width changes
    useLayoutEffect(() => {
        const nav = navRef.current;
        const trail = trailRef.current;
        const ellipsis = ellipsisRef.current;
        if (!nav || !trail || !ellipsis)
            return;
        const measure = () => {
            const widths = [...trail.children].map((child) => child.getBoundingClientRect().width);
            const gap = parseFloat(getComputedStyle(trail).columnGap) || 0;
            setMeasured(crumbsToHide(widths, ellipsis.getBoundingClientRect().width, gap, nav.getBoundingClientRect().width));
        };
        measure();
        if (typeof ResizeObserver === 'undefined')
            return;
        const observer = new ResizeObserver(measure);
        observer.observe(nav);
        observer.observe(trail);
        return () => observer.disconnect();
    }, []);
    const hidden = Math.max(measured, maxVisible == null ? 0 : crumbsToHide(crumbs.map(() => 0), 0, 0, 0, maxVisible));
    const shown = hidden > 0 ? [crumbs[0], _jsx(Folded, { crumbs: crumbs.slice(1, hidden + 1), isDisabled: props.isDisabled, onAction: props.onAction }, "folded"), ...crumbs.slice(hidden + 1)] : crumbs;
    return (_jsxs("nav", { ref: navRef, "aria-label": label, className: breadcrumbs({ className }), children: [_jsx(AriaBreadcrumbs, { ...props, className: "flex min-w-0 items-center gap-1.5", render: (list) => _jsx("ol", { ...list, "aria-label": undefined }), children: shown }), _jsxs("div", { "aria-hidden": "true", inert: true, className: "pointer-events-none invisible absolute inset-x-0 top-0 h-0 overflow-hidden", children: [_jsx("div", { ref: trailRef, className: "flex w-max items-center gap-1.5", children: crumbs.map((crumb, index) => {
                            const isCurrent = index === crumbs.length - 1;
                            return (_jsxs("span", { "data-current": isCurrent || undefined, className: breadcrumb({ className: typeof crumb.props.className === 'string' ? crumb.props.className : undefined }), children: [_jsx("span", { className: "whitespace-nowrap", children: crumb.props.children }), !isCurrent && _jsx(Separator, {})] }, crumb.key));
                        }) }), _jsxs("span", { ref: ellipsisRef, className: "flex w-max items-center gap-1.5", children: [_jsx("span", { className: button({ variant: 'ghost', size: 'small', className: ellipsisButton }), children: _jsx(Ellipsis, {}) }), _jsx(Separator, {})] })] })] }));
}
// Pulled in on each side so it takes about the room of a word, and stays on the line's height
const ellipsisButton = '-mx-1 -my-1 [--button-ghost-text:var(--color-muted)]';
/** The crumbs that don't fit, behind an ellipsis, in a menu in the order they'd have been in the trail */
function Folded({ crumbs, isDisabled, onAction }) {
    return (_jsxs(AriaBreadcrumb, { className: breadcrumb(), children: [_jsxs(MenuTrigger, { children: [_jsx(Button, { variant: "ghost", size: "small", "aria-label": "Show hidden pages", isDisabled: isDisabled, className: ellipsisButton, children: _jsx(Ellipsis, {}) }), _jsx(Menu, { placement: "bottom start", onAction: onAction, children: crumbs.map((crumb) => {
                            const { id, href, children, textValue } = crumb.props;
                            return (_jsx(MenuItem, { id: id ?? crumb.key ?? undefined, href: href, textValue: textValue, isDisabled: href == null, className: href == null ? '[--option-text:var(--color-muted)] opacity-100' : undefined, children: children }, crumb.key));
                        }) })] }), _jsx(Separator, {})] }));
}
