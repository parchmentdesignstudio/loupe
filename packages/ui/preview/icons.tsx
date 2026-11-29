import { useState } from 'react';
import { type IconName, type IconSize, type IconVariant, iconNames } from '@parchment/icons';
import { Icon } from '@parchment/icons/react';
import { Switch, ToggleButton, ToggleButtonGroup } from '../src/index.js';
import { byCategory } from './icon-categories.js';

// The icons page's library of every icon

// The guides: a dotted cross through the middle of each square, light enough to sit behind the icon, and the edge of the
// icon's own canvas around it
const cross = [
	'before:absolute before:inset-x-0 before:top-1/2 before:border-t before:border-dashed before:border-bleed/12',
	'after:absolute after:inset-y-0 after:left-1/2 after:border-l after:border-dashed after:border-bleed/12',
].join(' ');

// What the icons can be looked at in. Each is drawn at one size and scaled here, so 12px shows how it holds up small,
// and 32px and 48px show its details
const previewSizes = [12, 16, 24, 32, 48] as const;
type PreviewSize = (typeof previewSizes)[number];

// Every icon in a set, each in a square on a grid of hairlines, with the guides to turn off. The icons are in groups by
// what they draw, or in one grid in the same order, so a family such as the train and its carriages stays together.
// Its name shows on hover, and is its label for a screen reader
export function Icons({ variant, size }: { variant: IconVariant; size: IconSize }) {
	const [hasGuides, setGuides] = useState(true);
	const [isGrouped, setGrouped] = useState(true);
	const [shown, setShown] = useState<PreviewSize>(size);
	const categories = byCategory(iconNames({ variant, size }));
	// The squares grow with the icons, so a 48px one keeps room around it
	const grid = (names: IconName[]) => (
		<ul className="grid border-t border-l border-bleed/8" style={{ gridTemplateColumns: `repeat(auto-fill, minmax(${Math.max(48, shown * 2.5)}px, 1fr))` }}>
			{names.map((name) => (
				<li key={name} title={name} className={`relative flex aspect-square items-center justify-center border-r border-b border-bleed/8 ${hasGuides ? cross : ''}`}>
					<span className={`relative z-1 ${hasGuides ? 'outline outline-bleed/12' : ''}`}>
						<Icon name={name} variant={variant} size={size} label={name} className="block" style={{ width: shown, height: shown }} />
					</span>
				</li>
			))}
		</ul>
	);
	return (
		<div className="flex w-full flex-col gap-6">
			<div className="flex flex-wrap items-center gap-x-6 gap-y-3">
				<ToggleButtonGroup aria-label="Size" size="small" selectedKeys={[String(shown)]} onSelectionChange={(keys) => setShown(Number([...keys][0]) as PreviewSize)}>
					{previewSizes.map((each) => (
						<ToggleButton key={each} id={String(each)}>
							{each}px
						</ToggleButton>
					))}
				</ToggleButtonGroup>
				<Switch isSelected={isGrouped} onChange={setGrouped}>
					By category
				</Switch>
				<Switch isSelected={hasGuides} onChange={setGuides}>
					Guides
				</Switch>
			</div>
			{isGrouped
				? categories.map(([category, names]) => (
						<section key={category} aria-labelledby={`icons-${category.toLowerCase().replaceAll(' ', '-')}`} className="flex flex-col gap-3">
							<h3 id={`icons-${category.toLowerCase().replaceAll(' ', '-')}`} className="text-control font-medium">
								{category} <span className="font-normal text-muted tabular-nums">{names.length}</span>
							</h3>
							{grid(names)}
						</section>
					))
				: grid(categories.flatMap(([, names]) => names))}
		</div>
	);
}
