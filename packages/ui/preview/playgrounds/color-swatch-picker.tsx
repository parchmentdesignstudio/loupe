import { useState } from 'react';
import { type Color, parseColor } from 'react-aria-components';
import { Button, ColorSwatch, ColorSwatchPicker, ColorSwatchPickerItem } from '../../src/index.js';
import { Choice, ControlGroup, ControlRow, NumberControl, Playground, SwitchControl, pick, useRemembered } from '../playground.js';
import { extremes, randomColour } from './colour.js';

const palettes = {
	parchment: ['#fffdf8', '#f5ebe6', '#ceeea7', '#c76024', '#566861', '#0c2920'],
	fills: ['#0000', '#ffffff', '#f4f5f1', '#dfe2da', '#fbf6ef', '#1f2f31'],
	extremes,
} as const;
type Palette = keyof typeof palettes | 'random';
const paletteNames: readonly Palette[] = [...(Object.keys(palettes) as Palette[]), 'random'];

const sizes = { small: '[--color-swatch-picker-item-size:--spacing(6)]', medium: undefined, large: '[--color-swatch-picker-item-size:--spacing(12)]' } as const;
type Size = keyof typeof sizes;
const widths = { narrow: 'max-w-40', medium: 'max-w-sm', wide: 'max-w-none' } as const;
type Width = keyof typeof widths;
const layouts = ['grid', 'stack'] as const;

const randomSet = (count: number) => Array.from({ length: count }, () => randomColour().toString('hexa'));

// A palette repeats to fill the count, so many swatches can be tried with any of them. Each colour is its swatch's key,
// so a repeat is nudged lighter or darker until it's one of a kind
function coloursFor(palette: Palette, count: number, random: string[]) {
	const source = palette === 'random' ? random : palettes[palette];
	const seen = new Set<string>();
	return Array.from({ length: count }, (_, index) => {
		const base = parseColor(source[index % source.length]).toFormat('hsl');
		const lightness = base.getChannelValue('lightness');
		let colour = base;
		for (let step = 1; seen.has(colour.toString('hexa')); step++) {
			const offset = Math.ceil(step / 2) * 4 * (step % 2 ? 1 : -1);
			colour = base.withChannelValue('lightness', Math.min(100, Math.max(0, lightness + offset)));
		}
		seen.add(colour.toString('hexa'));
		return colour.toString('hexa');
	});
}

export function ColorSwatchPickerPlayground() {
	const [palette, setPalette] = useRemembered('palette', 'parchment', paletteNames);
	const [count, setCount] = useRemembered('count', 6, (stored) => stored >= 0 && stored <= 60);
	const [random, setRandom] = useState(() => randomSet(40));
	const [size, setSize] = useRemembered('size', 'medium', Object.keys(sizes) as Size[]);
	const [width, setWidth] = useRemembered('width', 'wide', Object.keys(widths) as Width[]);
	const [layout, setLayout] = useRemembered('layout', 'grid', layouts);
	const [value, setValue] = useState<Color | null>(() => parseColor('#c76024'));
	const [disableSome, setDisableSome] = useRemembered('disableSome', false);
	const [isFocused, setFocused] = useRemembered('isFocused', false);
	// Nothing chosen needs the picker uncontrolled, as its value can’t be null, so it’s remounted to clear it
	const [round, setRound] = useState(0);
	const colours = coloursFor(palette, count, random);
	const restart = (selected: Color | null) => {
		setValue(selected);
		setRound((current) => current + 1);
	};
	const shuffle = () => {
		const nextRandom = randomSet(40);
		const nextPalette = pick(paletteNames);
		const nextCount = pick([1, 3, 6, 12, 24, 40]);
		setRandom(nextRandom);
		setPalette(nextPalette);
		setCount(nextCount);
		setSize(pick(Object.keys(sizes) as Size[]));
		setWidth(pick(Object.keys(widths) as Width[]));
		const options = coloursFor(nextPalette, nextCount, nextRandom);
		restart(Math.random() < 0.2 ? null : parseColor(pick(options)));
	};
	return (
		<Playground
			onRandom={shuffle}
			preview={<Choice label="Room" options={Object.keys(widths) as Width[]} value={width} onChange={setWidth} />}
			controls={
				<>
					<ControlGroup label="Content">
						<Choice
							label="Palette"
							options={paletteNames}
							value={palette}
							onChange={(next) => {
								setPalette(next);
								restart(value);
							}}
						/>
						<NumberControl label="Swatches" value={count} onChange={setCount} minValue={0} maxValue={60} />
					</ControlGroup>
					<ControlGroup label="Appearance">
						<Choice label="Swatch size" options={Object.keys(sizes) as Size[]} value={size} onChange={setSize} />
						<Choice label="Layout" options={layouts} value={layout} onChange={setLayout} />
					</ControlGroup>
					<ControlGroup label="State">
						<SwitchControl label="Focused" value={isFocused} onChange={setFocused} />
						<SwitchControl label="Every third disabled" value={disableSome} onChange={setDisableSome} />
						<ControlRow label="Chosen">
							<div className="flex items-center gap-2">
								<span className="text-control text-ink tabular-nums">{value ? value.toString('hexa') : 'Nothing'}</span>
								<Button variant="ghost" size="small" onPress={() => restart(null)} isDisabled={!value}>
									Clear
								</Button>
							</div>
						</ControlRow>
					</ControlGroup>
				</>
			}
		>
			{count === 0 ? (
				<p className="text-control text-muted">No swatches</p>
			) : (
				<ColorSwatchPicker
					key={round}
					aria-label="Colour"
					layout={layout}
					defaultValue={value ?? undefined}
					onChange={setValue}
					className={[widths[width], layout === 'stack' && 'flex-col'].filter(Boolean).join(' ')}
				>
					{colours.map((color, index) => (
						<ColorSwatchPickerItem key={index} color={color} className={sizes[size]} isDisabled={disableSome && index % 3 === 2} data-show-focus={(isFocused && index === 0) || undefined} />
					))}
				</ColorSwatchPicker>
			)}
		</Playground>
	);
}

// An artboard’s fills, as the device tool offers them: none, white, greys, cream and ink
export const WithNone = () => (
	<ColorSwatchPicker aria-label="Fill" defaultValue="#0000">
		{palettes.fills.map((color) => (
			<ColorSwatchPickerItem key={color} color={color} />
		))}
	</ColorSwatchPicker>
);

// Some of Parchment’s own: linen, marigold, apricot, claret, olive and pine
const own = ['#fbfaf9', '#f5c03c', '#f68543', '#eea3a3', '#516426', '#0c2920'];

export const SwatchesOnTheirOwn = () => own.map((color) => <ColorSwatch key={color} color={color} />);
