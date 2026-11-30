import { ColorThumb as AriaColorThumb, type ColorThumbProps } from 'react-aria-components/ColorThumb';
import { composeRenderProps } from 'react-aria-components/composeRenderProps';
import { tv } from './tv.js';

export type { ColorThumbProps };

// Filled with the colour under it, so a white edge and a black ring keep it in sight on any colour, in either mode.
// Keyboard focus grows it, as an outline would vanish against some colours. React Aria marks that focus with
// data-focus-visible, and until it hydrates, the input inside the thumb shows it by its own :focus-visible
export const colorThumb = tv({
	base: 'size-5 rounded-full border-2 border-(color:--color-thumb-edge,var(--color-white)) shadow-[0_0_0_1px_oklch(0_0_0/24%),0_1px_3px_oklch(0_0_0/32%)] transition-[scale] duration-fast ease-standard motion-reduce:transition-none in-data-[show-focus]:scale-125 data-focus-visible:scale-125 has-focus-visible:not-data-focused:scale-125',
});

/** The handle of a ColorArea or ColorSlider, which places it */
export function ColorThumb(props: ColorThumbProps) {
	return <AriaColorThumb {...props} className={composeRenderProps(props.className, (className) => colorThumb({ className }))} />;
}
