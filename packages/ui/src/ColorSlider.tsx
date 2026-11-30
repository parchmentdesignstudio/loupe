import type { ReactNode } from 'react';
import { type Color, type ColorChannel, ColorSlider as AriaColorSlider, type ColorSliderProps as AriaColorSliderProps, SliderOutput, SliderTrack } from 'react-aria-components/ColorSlider';
import { composeRenderProps } from 'react-aria-components/composeRenderProps';
import { useLocale } from 'react-aria-components/I18nProvider';
import { checkerboard } from './ColorSwatch.js';
import { ColorThumb } from './ColorThumb.js';
import { Label } from './Field.js';
import { tv } from './tv.js';

// React Aria paints the track with the channel's range of colour, over the checkerboard for alpha. The slider is a
// group, so the well goes grey by the data-disabled React Aria sets on it
const colorSlider = tv({
	slots: {
		base: 'group/color-slider flex flex-col gap-1.5',
		header: 'flex items-baseline justify-between gap-3',
		output: 'ms-auto font-(family-name:--typeface-body) text-control text-muted tabular-nums',
		well: 'rounded-(--color-slider-radius) bg-center group-data-disabled/color-slider:grayscale',
		track: 'relative size-full rounded-[inherit] inset-ring inset-ring-bleed/12',
		thumb: '',
	},
	variants: {
		orientation: {
			horizontal: { well: 'h-6 w-full', thumb: 'top-1/2' },
			vertical: { base: 'items-center', well: 'w-6 flex-1', thumb: 'left-1/2' },
		},
	},
});

// React Aria shows a hue to two places, such as 19.16°, so the value is rounded to its channel's step first
function format(color: Color, channel: ColorChannel, locale: string) {
	const { step } = color.getChannelRange(channel);
	return color.withChannelValue(channel, Math.round(color.getChannelValue(channel) / step) * step).formatChannelValue(channel, locale);
}

export interface ColorSliderProps extends Omit<AriaColorSliderProps, 'children'> {
	/** Shown over the track. Without one, it's the channel's name, such as Hue */
	label?: ReactNode;
}

/** One channel of a colour along a track, such as its hue or alpha, with the value over it */
export function ColorSlider({ label, ...props }: ColorSliderProps) {
	const { locale } = useLocale();
	const slots = colorSlider({ orientation: props.orientation ?? 'horizontal' });
	return (
		<AriaColorSlider {...props} className={composeRenderProps(props.className, (className) => slots.base({ className }))}>
			{({ state }) => (
				<>
					<div className={slots.header()}>
						<Label>{label}</Label>
						<SliderOutput className={slots.output()}>{format(state.value, props.channel, locale)}</SliderOutput>
					</div>
					<div className={slots.well()} style={{ backgroundImage: checkerboard, backgroundSize: '8px 8px' }}>
						<SliderTrack className={slots.track()}>
							<ColorThumb className={slots.thumb()} />
						</SliderTrack>
					</div>
				</>
			)}
		</AriaColorSlider>
	);
}
