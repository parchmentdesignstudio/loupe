import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Button as AriaButton } from 'react-aria-components/Button';
import { composeRenderProps } from 'react-aria-components/composeRenderProps';
import { ProgressCircle } from './ProgressBar.js';
import { focusRing, tv } from './tv.js';
// Each state is styled by the data attribute React Aria sets for it, such as data-hovered, so the classes are the same
// whatever state the button is in, and a page rendered on a server has them all. Until React Aria hydrates, the browser's
// own :hover stands in, on a button element that's enabled and not pending, as React Aria doesn't hover those, and a
// message's bubble, a div with a button's face, stays still. A press is React Aria's alone, as :active stays on a press
// dragged off the button, which React Aria lets go of. The fill sits on a ::before. Secondary insets it 1px so the root's background is a faux border; primary and quiet fill the whole button
// and take their edge from a shadow. Either way every variant is the same size, with a border or without, unless a brand
// gives a filled variant a tray: --button-primary-tray, or quiet's or danger's, sets it in a gap round the fill, as a well
// with a face sitting in it. The button grows by it, so the label keeps its room, and --button-radius stays the face's.
// The variant's shadow paints the tray, so it's 0 unless a brand sets it, and every other button is as it was
export const button = tv({
    extend: focusRing,
    base: [
        // Relative, so its layers sit in it, and kept from shrinking in a row, both at no weight, as where it sits is the
        // page's: a className that places it, as a dialog's close button is in its corner, or flexes it, wins
        'z-0 cursor-default items-center font-(family-name:--typeface-body) font-(--button-font-weight) [--shadow-raised-color:var(--button-shadow)] forced-colors:border forced-colors:border-[ButtonBorder] motion-reduce:transition-none [:where(&)]:relative [:where(&)]:shrink-0',
        // What's inside presses in as one, so the button's edge and shadow stay where they are
        '*:transition-[scale] *:duration-fast *:ease-standard motion-reduce:*:transition-none',
        'before:absolute before:-z-1 before:transition-[background-color,box-shadow] before:duration-fast before:ease-standard motion-reduce:before:transition-none',
        'data-pressed:*:scale-(--button-press-scale)',
        'data-disabled:text-muted forced-colors:data-disabled:border-[GrayText] forced-colors:data-disabled:text-[GrayText]',
    ],
    variants: {
        // Primary is marigold, the brand's yellow, for what a page leads with. On a marigold ground it nearly blends in, and its
        // rim and shadow lift it. Secondary is white and raised, for most actions. Quiet is slate, the brand's light partner
        // to pine, for a lead quieter than marigold. Primary and quiet keep ink text in the dark too, as their fills stay light. Each sets a --fill, and a --rim a sixth darker for its
        // border; primary's turns 16° on the wheel too, so it leans orange rather than olive. The fills and their
        // text are tokens, as --button-primary-fill, so a site can recolour them. The fill has to stay opaque, or the faux border shows through it, so hovers lay a wash over
        // it rather than going translucent. Outline is secondary's edge alone, outside the box as the others' are, so it lines up with them
        variant: {
            primary: [
                'text-(color:--button-primary-text,var(--color-on-primary))',
                '[--fill:var(--button-primary-fill,var(--color-primary))] [--tray:var(--button-primary-tray,0px)]',
                '[--rim:oklch(from_var(--fill)_calc(l*var(--button-filled-rim))_c_calc(h-16))]',
                'shadow-button-primary before:shadow-button-primary-bevel',
                'data-hovered:shadow-button-primary-lifted hover:enabled:not-data-pending:shadow-button-primary-lifted',
            ],
            // In the dark, surface's fill and the dark edge, as a chosen toggle has, so it stands clear of the panel and of outline.
            // There the edge is half a pixel, as a field's is, since a full pixel of dark makes the button look a pixel smaller
            secondary: [
                'bg-[light-dark(var(--color-raised),var(--color-surface))] text-(color:--button-secondary-text,var(--color-ink)) shadow-button [--edge:light-dark(color-mix(in_oklab,var(--bleed)_12%,transparent),transparent)] [--fine-edge:light-dark(transparent,var(--dark-edge))] before:bg-[light-dark(var(--color-raised),var(--color-surface))]',
                'data-hovered:shadow-button-lifted data-hovered:bg-linear-to-r data-hovered:from-bleed/4 data-hovered:to-bleed/4 data-hovered:before:bg-linear-to-r data-hovered:before:from-bleed/4 data-hovered:before:to-bleed/4',
                'hover:enabled:not-data-pending:shadow-button-lifted hover:enabled:not-data-pending:bg-linear-to-r hover:enabled:not-data-pending:from-bleed/4 hover:enabled:not-data-pending:to-bleed/4 hover:enabled:not-data-pending:before:bg-linear-to-r hover:enabled:not-data-pending:before:from-bleed/4 hover:enabled:not-data-pending:before:to-bleed/4',
            ],
            quiet: [
                'text-(color:--button-quiet-text,var(--color-on-quiet))',
                '[--fill:var(--button-quiet-fill,var(--color-quiet))] [--tray:var(--button-quiet-tray,0px)]',
                '[--rim:oklch(from_var(--fill)_calc(l*var(--button-filled-rim))_calc(c*0.84)_h)]',
                'shadow-button-quiet before:shadow-button-quiet-bevel',
                'data-hovered:shadow-button-quiet-lifted hover:enabled:not-data-pending:shadow-button-quiet-lifted',
            ],
            // For an action that destroys something. Red in both themes, as the danger token turns light in the dark
            danger: [
                'text-(color:--button-danger-text,var(--color-on-danger-fill))',
                '[--fill:var(--button-danger-fill,var(--color-danger-fill))] [--tray:var(--button-danger-tray,0px)]',
                '[--rim:oklch(from_var(--fill)_calc(l*var(--button-filled-rim))_c_h)]',
                'shadow-button-danger before:shadow-button-danger-bevel',
                '[--top-line-strength:var(--button-danger-top-line-dark-strength)] [--bottom-line-strength:var(--button-danger-bottom-line-dark-strength)]',
                'data-hovered:shadow-button-danger-lifted hover:enabled:not-data-pending:shadow-button-danger-lifted',
            ],
            // Fainter in the dark, where secondary's lighter fill would otherwise be all that tells them apart
            outline: 'text-(color:--button-outline-text,var(--color-ink)) shadow-[0_0_0_1px_var(--edge)] [--edge:light-dark(color-mix(in_oklab,var(--bleed)_12%,transparent),color-mix(in_oklab,var(--bleed)_8%,transparent))] data-hovered:bg-bleed/4 hover:enabled:not-data-pending:bg-bleed/4',
            ghost: 'text-(color:--button-ghost-text,var(--color-ink)) data-hovered:bg-bleed/4 hover:enabled:not-data-pending:bg-bleed/4',
        },
        // Rounded corners, from --button-radius, or full: a pill round a label and a circle round an icon
        shape: {
            rounded: '',
            full: 'rounded-full',
        },
        // No set height: the padding, a token for each size, adds to the 20px line. An icon sits on the line, as text does,
        // so a button with only an icon is as tall. The label brings 4px of its own each side, tucking an icon closer to the
        // corner than text. A button with just an icon pads it evenly, so it's square, or a circle when full. A small
        // button's text is a step smaller, --button-small-text, on the same line
        size: {
            medium: 'px-[calc(var(--button-padding-x)+var(--tray))] py-[calc(var(--button-padding-y)+var(--tray))]',
            small: 'px-[calc(var(--button-small-padding-x)+var(--tray))] py-[calc(var(--button-small-padding-y)+var(--tray))] [--text-control:var(--button-small-text)]',
        },
        // Its label and icons sit in its middle, or at its start, as in a list of suggestions
        align: {
            center: 'justify-center',
            start: 'justify-start',
        },
        // A button lays itself out round its label, at a control's text size, its fill and shadow easing as they change.
        // A face is the rest, its fill, edge and shadow, for something that lays itself out, as a person's message does
        layout: {
            button: 'inline-flex text-control transition-[background-color,box-shadow,opacity] duration-fast ease-standard',
            face: '',
        },
    },
    compoundVariants: [
        // Primary, quiet and danger: the colours their shadows and bevels are drawn in. The shadows themselves are each
        // variant's in styles/theme.css, side by side. Each line is one part, and hover lightens the gradient
        {
            variant: ['primary', 'quiet', 'danger'],
            class: [
                // Every amount here is a --button-filled-* token in styles/components.css, which is where to tweak them. Colours
                // go through variables, as Tailwind can't tell an arbitrary light-dark() is a colour and drops the class.
                // The ring is the border, in the button's own --rim, and the fill covers the whole button, so it's the only
                // edge. In the dark a darker rim muddies the fill against the ground, so there's none, and the lines inside
                // do its job. Under it, raised's shadow, whose first layer in the light is a fainter, wider contact shadow
                '[--contact:light-dark(color-mix(in_oklab,var(--shadow-raised-color)_var(--button-filled-contact),transparent),transparent)] [--close:light-dark(transparent,var(--shadow-raised-color))]',
                '[--edge:light-dark(var(--rim),transparent)]',
                'before:inset-(--tray)',
                // The fill: lighter at the top, to its colour at the bottom, or in the light a touch deeper than it
                '[--fill-bottom:light-dark(oklch(from_var(--fill)_calc(l_-_var(--button-filled-depth))_calc(c*var(--button-filled-depth-chroma))_h),var(--fill))]',
                'before:bg-linear-to-b before:from-[color-mix(in_oklab,var(--fill),white_var(--button-filled-light))] before:to-(color:--fill-bottom)',
                // The bevel, a crisp light line under the top and a soft band below it, and a band of the --rim's colour along
                // the bottom. In the light the bevel's line has a highlight over it, and a fainter one along the bottom
                '[--bevel:color-mix(in_oklab,var(--fill),white_var(--button-filled-bevel))] [--bevel-line:light-dark(var(--bevel),transparent)]',
                '[--highlight:light-dark(oklch(from_var(--bevel)_calc(l_+_var(--button-filled-highlight))_calc(c*var(--button-filled-highlight-chroma))_h),transparent)] [--highlight-bottom:color-mix(in_oklab,var(--highlight)_var(--button-filled-highlight-bottom),transparent)]',
                '[--rim-shade:light-dark(var(--rim),color-mix(in_oklab,var(--rim)_var(--button-filled-shade-dark),transparent))] [--rim-deep:light-dark(transparent,var(--rim))]',
                // In the dark, a bright line along the top and a lighter one along the bottom, as secondary's top light is. Danger
                // sets how much they show, as they're harsh on red
                '[--top-line:light-dark(transparent,color-mix(in_oklab,color-mix(in_oklab,var(--fill),white_var(--button-filled-top-line-dark))_var(--top-line-strength,100%),transparent))]',
                '[--bottom-line:light-dark(transparent,color-mix(in_oklab,color-mix(in_oklab,var(--fill),white_var(--button-filled-bottom-line-dark))_var(--bottom-line-strength,var(--button-filled-bottom-line-dark-strength)),transparent))]',
            ],
        },
        // With a tray, the button's corners are the face's plus the tray, so the two curves run side by side. A full button's
        // face inherits its rounding, which stays round
        { variant: ['primary', 'quiet', 'danger'], shape: 'rounded', class: 'rounded-[calc(var(--button-radius)+var(--tray))] before:rounded-(--button-radius)' },
        { variant: ['primary', 'quiet', 'danger'], shape: 'full', class: 'before:rounded-[inherit]' },
        // The rest have no tray, and their face sits a pixel inside the edge, its corners a pixel tighter
        { variant: ['secondary', 'outline', 'ghost'], class: '[--tray:0px] before:inset-px' },
        { variant: ['secondary', 'outline', 'ghost'], shape: 'rounded', class: 'rounded-(--button-radius) before:rounded-[calc(var(--button-radius)-1px)]' },
        { variant: ['secondary', 'outline', 'ghost'], shape: 'full', class: 'before:rounded-full' },
        // Hovered, the gradient lightens, unless it's pressed as well, when the press flattens it
        {
            variant: ['primary', 'quiet', 'danger'],
            class: [
                'data-hovered:not-data-pressed:before:from-[color-mix(in_oklab,var(--fill),white_calc(var(--button-filled-hover-light)+var(--button-filled-light)))]',
                'data-hovered:not-data-pressed:before:to-[color-mix(in_oklab,var(--fill),white_var(--button-filled-hover-light))]',
                'hover:enabled:not-data-pending:not-data-pressed:before:from-[color-mix(in_oklab,var(--fill),white_calc(var(--button-filled-hover-light)+var(--button-filled-light)))]',
                'hover:enabled:not-data-pending:not-data-pressed:before:to-[color-mix(in_oklab,var(--fill),white_var(--button-filled-hover-light))]',
            ],
        },
        // Hovered, a raised button lifts a little, as --shadow-button-lifted, in each variant's own classes: the contact
        // shadow tightens, and two deeper layers join. Pressed, it sits down: the shadow goes, leaving the edge ring, and
        // primary and quiet lose their inner line and bevel as their fill flattens
        { variant: ['primary', 'secondary', 'quiet', 'danger'], class: 'data-pressed:[--shadow-raised-color:transparent]' },
        { variant: ['primary', 'quiet', 'danger'], class: 'data-pressed:before:from-(color:--fill) data-pressed:before:to-(color:--fill) data-pressed:before:shadow-none' },
        // Disabled, a raised button goes flat and grey: the ::before goes, taking the fill, inner line and bevel with it,
        // and so does the shadow. Outline keeps its line and ghost stays bare, both with muted text
        { variant: ['primary', 'secondary', 'quiet', 'danger'], class: 'data-disabled:bg-bleed/12 data-disabled:shadow-none data-disabled:before:content-none' },
    ],
    defaultVariants: {
        variant: 'primary',
        shape: 'rounded',
        size: 'medium',
        align: 'center',
        layout: 'button',
    },
});
// Browsers snap text to whole pixels, so a lift under 1px does nothing and 1px lifts it too far. Left on its line, a
// label's capitals sit a touch low and its ascenders centre, which reads as centred. Its room either side is in em, 4px
// at the 13px control size and 5px at the 16px it goes to on a phone, rounded to the pixel, so it grows with the text, as the gap to an icon does
const label = 'px-[round(1em*4/13,1px)]';
// The icons and label together, so a press scales them around one centre and the gap between them with them
const contents = 'inline-flex items-center gap-[round(1em*4/13,1px)] [&>svg]:my-[calc((1lh-1rem)/2)]';
// Pending, the contents fade rather than go, so the button keeps its width and its name is still read out, and a
// spinner takes their place in the middle
const pending = 'opacity-0';
const spinner = 'absolute inset-0 m-auto';
// Text is a label, with room either side. Anything else, such as an icon, is the button's only content, padded evenly
const isText = (children) => typeof children === 'string' || (Array.isArray(children) && children.some((child) => typeof child === 'string'));
export function Button({ variant, shape, size, align, start, end, ...props }) {
    return (_jsx(AriaButton, { ...props, className: composeRenderProps(props.className, (className) => button({ variant, shape, size, align, className })), children: composeRenderProps(props.children, (children, { isPending }) => (_jsxs(_Fragment, { children: [_jsxs("span", { className: isPending ? `${contents} ${pending}` : contents, children: [start, isText(children) ? _jsx("span", { className: label, children: children }) : children, end] }), isPending && _jsx(ProgressCircle, { "aria-label": "Pending", isIndeterminate: true, className: spinner })] }))) }));
}
