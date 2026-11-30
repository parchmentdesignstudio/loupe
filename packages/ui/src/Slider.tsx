import { useId } from 'react';
import { composeRenderProps } from 'react-aria-components/composeRenderProps';
import { Slider as AriaSlider, SliderFill, type SliderProps as AriaSliderProps, SliderOutput, SliderThumb, SliderTrack } from 'react-aria-components/Slider';
import { Description, type FieldTextProps, Label } from './Field.js';
import { focusRing, tv } from './tv.js';

// The track is the area that takes a press, as tall as the thumb, with the rail drawn thin through its middle. The
// slider is a group, so the rail and fill answer to the data-disabled React Aria sets on it. The well is only there when
// it's not disabled, as inset-shadow-none comes earlier in the CSS than inset-shadow-well and would lose
const slider = tv({
	slots: {
		base: 'group/slider flex flex-col gap-1.5',
		header: 'flex flex-wrap items-baseline justify-between gap-x-3',
		output: 'ms-auto font-(family-name:--typeface-body) text-control whitespace-nowrap text-muted tabular-nums',
		track: 'relative',
		rail: 'absolute rounded-full bg-bleed/12 forced-colors:border forced-colors:border-[ButtonBorder] group-not-data-disabled/slider:inset-shadow-well',
		fill: 'rounded-full bg-(--slider-fill,var(--color-ink)) forced-colors:bg-[Highlight] group-data-disabled/slider:bg-muted',
	},
	variants: {
		orientation: {
			horizontal: { track: 'h-5 w-full', rail: 'inset-x-0 top-1/2 h-1.5 -translate-y-1/2' },
			vertical: { base: 'items-center', track: 'w-5 flex-1', rail: 'inset-y-0 left-1/2 w-1 -translate-x-1/2' },
		},
	},
});

// React Aria sets the thumb's left and a translate of -50% both ways, so top-1/2 is all it takes to centre it on the rail.
// Its focus is on the input inside it, so before React Aria hydrates, the ring shows for that input's own :focus-visible
const thumb = tv({
	extend: focusRing,
	base: 'w-3 h-5 rounded-sm bg-(--slider-thumb,var(--color-knob)) shadow-handle forced-colors:border forced-colors:border-[ButtonText] forced-colors:bg-[ButtonFace] has-focus-visible:not-data-focused:outline-2 data-disabled:bg-bleed/24 data-disabled:shadow-none forced-colors:data-disabled:border-[GrayText]',
	variants: {
		orientation: {
			horizontal: 'top-1/2',
			vertical: 'left-1/2',
		},
	},
});

export interface SliderProps<T extends number | number[]> extends Omit<AriaSliderProps<T>, 'children'>, Omit<FieldTextProps, 'errorMessage'> {
	/** A name for each thumb of a range, such as Minimum and Maximum */
	thumbLabels?: string[];
}

/** A number between two limits, dragged or moved with the arrow keys. An array of values makes a range, with a thumb for each */
export function Slider<T extends number | number[]>({ label, description, thumbLabels, ...props }: SliderProps<T>) {
	const descriptionId = useId();
	const orientation = props.orientation ?? 'horizontal';
	const slots = slider({ orientation });
	return (
		<AriaSlider {...props} className={composeRenderProps(props.className, (className) => slots.base({ className }))}>
			{({ state }) => (
				<>
					<div className={slots.header()}>
						{label && <Label>{label}</Label>}
						<SliderOutput className={slots.output()}>{state.values.map((_, index) => state.getThumbValueLabel(index)).join(' – ')}</SliderOutput>
					</div>
					<SliderTrack className={slots.track()}>
						<div className={slots.rail()}>
							<SliderFill className={slots.fill()} />
						</div>
						{state.values.map((_, index) => (
							<SliderThumb
								key={index}
								index={index}
								aria-label={thumbLabels?.[index]}
								aria-describedby={description ? descriptionId : undefined}
								className={thumb({ orientation })}
							/>
						))}
					</SliderTrack>
					{description && <Description id={descriptionId}>{description}</Description>}
				</>
			)}
		</AriaSlider>
	);
}
