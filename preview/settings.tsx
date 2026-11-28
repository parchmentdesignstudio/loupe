import { Icon } from '@parchment/icons/react';
import { useEffect, useState, useSyncExternalStore } from 'react';
import { ShadowSettings } from './shadows.js';
import { ThemeSettings } from './theme.js';
import { type Appearance as Scheme, DialogHeading, Drawer, Switch, ToggleButton, ToggleButtonGroup, Tooltip, TooltipTrigger, useAppearance, useOnOffLabels } from '../src/index.js';

// Kept between visits where the browser lets it, and forgotten quietly where it doesn't
export function remembered<T extends string>(key: string, fallback: T): T {
	try {
		return (localStorage.getItem(key) as T | null) ?? fallback;
	} catch {
		return fallback;
	}
}

export function remember(key: string, value: string) {
	try {
		localStorage.setItem(key, value);
	} catch {}
}

// Each as an icon alone, so the three fit the column at any text size, with its name in a tooltip
const schemes = [
	{ id: 'light', name: 'Light', icon: 'sun-max' },
	{ id: 'auto', name: 'Auto', icon: 'display' },
	{ id: 'dark', name: 'Dark', icon: 'moon' },
] as const;

/** Light, dark, or as the system has it, for the whole preview */
export function Appearance() {
	const [appearance, setAppearance] = useAppearance();

	return (
		<section className="flex flex-col gap-2">
			<h2 className="text-label text-muted">Appearance</h2>
			<ToggleButtonGroup
				aria-label="Appearance"
				selectionMode="single"
				disallowEmptySelection
				selectedKeys={[appearance]}
				onSelectionChange={(keys) => setAppearance([...keys][0] as Scheme)}
			>
				{schemes.map(({ id, name, icon }) => (
					<TooltipTrigger key={id}>
						<ToggleButton id={id} aria-label={name}>
							<Icon name={icon} />
						</ToggleButton>
						<Tooltip>{name}</Tooltip>
					</TooltipTrigger>
				))}
			</ToggleButtonGroup>
		</section>
	);
}

/** As iOS's accessibility setting, a | and an O in every switch. They show anyway where the system asks for more contrast */
export function OnOffLabels() {
	const [isOn, setOn] = useOnOffLabels();

	return (
		<section className="flex flex-col gap-2">
			<h2 className="text-label text-muted">Accessibility</h2>
			<Switch isSelected={isOn} onChange={setOn}>
				On/off labels
			</Switch>
		</section>
	);
}

// Compose, which rearranges the page's layout, is on the page in development, from its Vite plugin. Only its loader
// is there until it's turned on, so a preview that never uses it never fetches it
type ComposeWindow = { parchmentCompose?: { toggle(on?: boolean): void; readonly active: boolean } };
const compose = () => (window as ComposeWindow).parchmentCompose;
const followCompose = (onChange: () => void) => {
	window.addEventListener('compose:change', onChange);
	return () => window.removeEventListener('compose:change', onChange);
};
const useHasCompose = () => useSyncExternalStore(followCompose, () => Boolean(compose()), () => false);

/** Turns Compose on and off. The switch stays where it was put while Compose is fetched, the first time it's turned on */
export function Layout() {
	const isOn = useSyncExternalStore(followCompose, () => compose()?.active ?? false, () => false);
	const [wanted, setWanted] = useState<boolean | null>(null);
	useEffect(() => {
		if (wanted === isOn) setWanted(null);
	}, [wanted, isOn]);
	// Where Compose can't be fetched, the switch goes back to off rather than saying it's on
	useEffect(() => {
		const onChange = (event: Event) => {
			if ((event as CustomEvent<{ failed?: boolean } | null>).detail?.failed) setWanted(null);
		};
		window.addEventListener('compose:change', onChange);
		return () => window.removeEventListener('compose:change', onChange);
	}, []);

	return (
		<section className="flex flex-col gap-2">
			<h2 className="text-label text-muted">Layout</h2>
			<Switch
				isSelected={wanted ?? isOn}
				onChange={(on) => {
					setWanted(on);
					compose()?.toggle(on);
				}}
			>
				Compose
			</Switch>
		</section>
	);
}

// One section at a time, as an inspector, so the column has room for more of them. Icons, as the names don't fit the
// column side by side, with each name in a tooltip
const panels = [
	{ id: 'appearance', name: 'Appearance', icon: 'circle-lefthalf-filled' },
	{ id: 'accessibility', name: 'Accessibility', icon: 'accessibility' },
	{ id: 'theme', name: 'Theme', icon: 'paintpalette' },
	{ id: 'shadows', name: 'Shadows', icon: 'square-on-square' },
	{ id: 'layout', name: 'Layout', icon: 'rectangle-split-3x1' },
] as const;

type Panel = (typeof panels)[number]['id'];

/** The settings sections behind a row of icons */
export function SettingsPanels() {
	const [remembers, setPanel] = useState<Panel>(() => remembered('settings-panel', 'appearance'));
	// Layout is only there with Compose, so a build, which has none, shows the first section in its place
	const hasCompose = useHasCompose();
	const shown = panels.filter(({ id }) => id !== 'layout' || hasCompose);
	const panel = shown.some(({ id }) => id === remembers) ? remembers : 'appearance';

	return (
		<div className="flex flex-col gap-6">
			<ToggleButtonGroup
				aria-label="Settings"
				variant="raised"
				size="small"
				width="fill"
				selectionMode="single"
				disallowEmptySelection
				selectedKeys={[panel]}
				onSelectionChange={(keys) => {
					const next = [...keys][0] as Panel;
					setPanel(next);
					remember('settings-panel', next);
				}}
			>
				{shown.map(({ id, name, icon }) => (
					<TooltipTrigger key={id}>
						<ToggleButton id={id} aria-label={name}>
							<Icon name={icon} />
						</ToggleButton>
						<Tooltip>{name}</Tooltip>
					</TooltipTrigger>
				))}
			</ToggleButtonGroup>
			{panel === 'appearance' && <Appearance />}
			{panel === 'accessibility' && <OnOffLabels />}
			{panel === 'theme' && <ThemeSettings />}
			{panel === 'shadows' && <ShadowSettings />}
			{panel === 'layout' && <Layout />}
		</div>
	);
}

const wide = '(min-width: 48rem)';
const subscribe = (onChange: () => void) => {
	const list = matchMedia(wide);
	list.addEventListener('change', onChange);
	return () => list.removeEventListener('change', onChange);
};

/**
 * The preview's own settings, in a drawer at the card's end that pushes the page aside, so the theme is tuned against a
 * page that stays in view and undimmed. It sits in the card's scrolling row, so it's pinned under the bar at the card's
 * height. It takes the card's colour, and the card's bleed for its lines and controls, so it's one surface with the page
 * and the hairline between. Below md the phone's own drawer holds them, so there's none here
 */
export function SettingsDrawer({ isOpen, onOpenChange }: { isOpen: boolean; onOpenChange: (isOpen: boolean) => void }) {
	const isWide = useSyncExternalStore(subscribe, () => matchMedia(wide).matches, () => true);
	if (!isWide) return null;
	return (
		<div className="h-full shrink-0 max-md:sticky max-md:top-12 self-start [--drawer-push-fill:var(--color-panel)] [--ground-bleed:var(--panel-bleed)]">
			<Drawer mode="push" position="end" isOpen={isOpen} onOpenChange={onOpenChange} aria-label="Preview settings">
				{/* A bar as the chat's is, level with the page's, so the shell's toggles over its end sit on a bar rather than the panels */}
				<div className="-mx-(--dialog-padding) -mt-(--dialog-padding) mb-(--dialog-padding) flex h-12 shrink-0 items-center border-b border-bleed/8 ps-(--dialog-padding) pe-[calc(var(--docs-toggles,-0.375rem)+1.125rem)]">
					<DialogHeading className="min-w-0 flex-1 truncate pr-0 text-body font-medium">Settings</DialogHeading>
				</div>
				<SettingsPanels />
			</Drawer>
		</div>
	);
}
