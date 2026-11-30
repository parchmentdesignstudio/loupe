import { Swatch } from '../../src/index.js';

// The swatch page's stories, which have no playground

export const FourSizes = () => (
	<div className="flex items-end gap-4">
		{(['small', 'field', 'medium', 'large'] as const).map((size) => (
			<Swatch key={size} color="var(--color-primary)" size={size} label={`Marigold, ${size}`} />
		))}
	</div>
);

export const FromTokens = () => (
	<ul className="flex flex-col gap-2 text-control">
		{['primary', 'quiet', 'ink', 'muted', 'paper', 'danger'].map((name) => (
			<li key={name} className="flex items-center gap-2">
				<Swatch color={`var(--color-${name})`} size="medium" />
				<code className="font-mono text-label">--color-{name}</code>
			</li>
		))}
	</ul>
);

export const InText = () => (
	<p className="max-w-[36ch] text-pretty">
		Buttons lead with marigold <Swatch color="var(--color-primary)" size="small" /> and a selection tints with olive at 24%{' '}
		<Swatch color="color-mix(in oklab, var(--color-olive-91) 24%, transparent)" size="small" />, over the checkerboard.
	</p>
);

export const Empty = () => (
	<div className="flex items-center gap-4">
		<Swatch size="field" label="No colour yet" />
		<Swatch color="var(--color-primary)" size="field" label="Marigold" />
	</div>
);
