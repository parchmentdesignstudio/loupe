import { useState } from 'react';
import { Button as AriaButton } from 'react-aria-components';
import { ColorSwatch, Tooltip, TooltipTrigger } from '../src/index.js';
import { hexOf } from './palette.js';

// The colour page's stories: the palette, as styles/brands/parchment.css sets it

// Parchment’s own, in the order of the parchment-brand board in Sketch, with the role each makes
const brand = [
	{ name: 'linen-99', role: 'panel' },
	{ name: 'linen-97', role: 'ground' },
	{ name: 'marigold-83' },
	{ name: 'apricot-73' },
	{ name: 'claret-79' },
	{ name: 'claret-36' },
	{ name: 'olive-47' },
	{ name: 'slate-86' },
	{ name: 'pine-26', role: 'ink' },
];

// Each hue’s light, mid and dark, in the order of Steve’s palette
const hues = {
	red: [87, 67, 35],
	orange: [89, 72, 41],
	yellow: [91, 76, 40],
	green: [89, 68, 46],
	teal: [88, 69, 48],
	sky: [85, 69, 37],
	blue: [82, 56, 29],
	violet: [82, 54, 27],
	pink: [87, 70, 33],
};

const greySteps = [97, 94, 90, 84, 76, 66, 56, 46, 36, 26];

// What the roles take besides the five, by hue, such as the light mode’s ground, the dark mode’s layers and danger’s reds
const derived = [
	['white', 'black'],
	['linen-99', 'linen-97', 'linen-30'],
	['cream-95', 'cream-80', 'umber-30'],
	['pine-95', 'pine-50', 'pine-35', 'pine-32', 'pine-29', 'pine-20', 'pine-16'],
	['red-81', 'red-50'],
];

// A palette colour that copies its custom property when pressed, with its name and value in the tooltip. Square, at the
// width of its column, as in Tailwind's palette
function CopySwatch({ name }: { name: string }) {
	const hex = hexOf(name);
	const [isCopied, setCopied] = useState(false);
	return (
		<TooltipTrigger delay={300} shouldCloseOnPress={false} onOpenChange={(isOpen) => !isOpen && setCopied(false)}>
			<AriaButton
				aria-label={`${name}, ${hex}, copy --color-${name}`}
				onPress={() => void navigator.clipboard.writeText(`--color-${name}`).then(() => setCopied(true))}
				className="block w-full cursor-default rounded-md outline-offset-2 outline-ink focus-visible:outline-2"
			>
				<ColorSwatch color={hex} size="fill" className="aspect-square" />
			</AriaButton>
			<Tooltip>
				<span className="font-mono">{isCopied ? 'Copied' : `${name} ${hex}`}</span>
			</Tooltip>
		</TooltipTrigger>
	);
}

// A row of swatches under a name, in a grid shared with the rows above and below, so the columns line up
function PaletteRow({ label, names }: { label: string; names: string[] }) {
	return (
		<div className="col-span-full grid grid-cols-subgrid items-center">
			<p className="pr-1.5 text-label font-medium">{label}</p>
			{names.map((name) => (
				<CopySwatch key={name} name={name} />
			))}
		</div>
	);
}

// The hues across and light, mid and dark down, as each hue's steps are its own
export function Hues() {
	const entries = Object.entries(hues);
	return (
		<div className="grid w-full grid-cols-[auto_repeat(9,minmax(0,1fr))] gap-x-1.5 gap-y-1.5">
			<div className="col-span-full grid grid-cols-subgrid text-center text-label font-medium text-muted">
				<span />
				{entries.map(([hue]) => (
					<span key={hue} className="truncate">
						{hue}
					</span>
				))}
			</div>
			{(['Light', 'Mid', 'Dark'] as const).map((label, index) => (
				<PaletteRow key={label} label={label} names={entries.map(([hue, steps]) => `${hue}-${steps[index]}`)} />
			))}
		</div>
	);
}

// The steps across, over one row of swatches
export function Greys({ name }: { name: string }) {
	return (
		<div className="grid w-full grid-cols-[auto_repeat(10,minmax(0,1fr))] gap-x-1.5 gap-y-1.5">
			<div className="col-span-full grid grid-cols-subgrid text-center text-label font-medium text-muted">
				<span />
				{greySteps.map((step) => (
					<span key={step}>{step}</span>
				))}
			</div>
			<PaletteRow label={name} names={greySteps.map((step) => `${name}-${step}`)} />
		</div>
	);
}

// A swatch with its name under it, split at the step so a long hue such as marigold still fits its column
function NamedSwatch({ name, role }: { name: string; role?: string }) {
	const [hue, step] = name.split('-');
	return (
		<div className="flex min-w-0 flex-col gap-1.5 text-center text-label">
			<CopySwatch name={name} />
			<p className="flex min-w-0 flex-col">
				<span className="truncate">{hue}</span>
				{step && <span className="text-muted">{step}</span>}
				{role && <span className="text-muted">{role}</span>}
			</p>
		</div>
	);
}

// Parchment's own in a row, with the role each makes
export function Brand() {
	return (
		<div className="grid w-full grid-cols-[repeat(9,minmax(0,1fr))] gap-x-1.5">
			{brand.map(({ name, role }) => (
				<NamedSwatch key={name} name={name} role={role} />
			))}
		</div>
	);
}

// A row for each set the roles take, in columns shared across the rows
export function Derived() {
	return (
		<div className="grid w-full grid-cols-[repeat(10,minmax(0,1fr))] gap-x-1.5 gap-y-4">
			{derived.map((names) => (
				<div key={names[0]} className="col-span-full grid grid-cols-subgrid">
					{names.map((name) => (
						<NamedSwatch key={name} name={name} />
					))}
				</div>
			))}
		</div>
	);
}
