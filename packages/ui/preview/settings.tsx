import { Icon } from '@parchment/icons/react';
import { Suspense, useEffect, useState, useSyncExternalStore } from 'react';
import { Choice, ControlGroup, SwitchControl } from './controls.js';
import { lazily } from './lazily.js';
import { type Appearance as Scheme, DialogHeading, Drawer, ToggleButton, ToggleButtonGroup, Tooltip, TooltipTrigger, useAppearance, useOnOffLabels } from '../src/index.js';

// The theme and shadow panels read the brand's CSS, and the theme's draws a colour picker, so each is fetched when it's
// first shown
const ThemeSettings = lazily(() => import('./theme.js'))('ThemeSettings');
const ShadowSettings = lazily(() => import('./shadows.js'))('ShadowSettings');

// A theme tried in the panel is put on as the page loads, from the CSS it was kept as. One kept before its CSS was is
// worked out by the panel itself, which is fetched for it
try {
	const css = localStorage.getItem('theme-css');
	if (css && !document.getElementById('loupe-theme')) document.head.append(Object.assign(document.createElement('style'), { id: 'loupe-theme', textContent: css }));
	else if (!css && localStorage.getItem('theme')) void import('./theme.js');
} catch {}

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
	for (const listener of keepers) listener();
}

const keepers = new Set<() => void>();

/**
 * A setting kept between visits, as remembered and remember keep it. A page drawn as the preview built comes up as if
 * there were none, and takes it as it comes to life, so the two agree
 */
export function useStored<T extends string>(key: string, fallback: T) {
	const value = useSyncExternalStore(
		(onChange) => {
			keepers.add(onChange);
			return () => keepers.delete(onChange);
		},
		() => remembered(key, fallback),
		() => fallback,
	);
	return [value, (next: T) => remember(key, next)] as const;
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

/** Whether Compose is on, and turning it on and off. It reads as where it was put while Compose is fetched, the first time */
function useCompose() {
	const isOn = useSyncExternalStore(followCompose, () => compose()?.active ?? false, () => false);
	const [wanted, setWanted] = useState<boolean | null>(null);
	// Clears the optimistic state once Compose settles into it, or when Compose can't be fetched
	useEffect(() => {
		const onChange = (event: Event) => {
			const failed = Boolean((event as CustomEvent<{ failed?: boolean } | null>).detail?.failed);
			const active = compose()?.active ?? false;
			setWanted((current) => (failed || current === active ? null : current));
		};
		window.addEventListener('compose:change', onChange);
		return () => window.removeEventListener('compose:change', onChange);
	}, []);
	const toggle = (on: boolean) => {
		setWanted(on);
		compose()?.toggle(on);
	};
	return [wanted ?? isOn, toggle] as const;
}

const schemes = ['light', 'auto', 'dark'] as const satisfies readonly Scheme[];

/**
 * How the preview looks and behaves for whoever's reading it, as rows of controls, as a playground's are: light or dark,
 * the switches' on/off labels, and Compose where it's on the page
 */
export function Customisation() {
	const [appearance, setAppearance] = useAppearance();
	const [hasLabels, setLabels] = useOnOffLabels();
	const hasCompose = useHasCompose();
	const [isComposing, setComposing] = useCompose();
	// On a phone these sit in a drawer over the page, which Compose can't reach past, so turning it on closes the drawer
	// first, as Escape does: a sheet closed from its state is left over the page, leaving. Compose comes on once it's gone
	const turnCompose = (on: boolean) => {
		const drawer = document.querySelector('[data-sheet-content]');
		if (!on || !drawer || !matchMedia('(width < 48rem)').matches) return setComposing(on);
		// After the tap that turned it on has finished, as a sheet that starts to close under a finger stops halfway
		setTimeout(() => {
			drawer.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true }));
			const started = performance.now();
			const whenGone = () => {
				if (document.querySelector('[data-exiting]') && performance.now() - started < 1500) requestAnimationFrame(whenGone);
				else compose()?.toggle(true);
			};
			requestAnimationFrame(whenGone);
		}, 120);
	};

	return (
		<div className="flex flex-col">
			<ControlGroup label="Appearance">
				<Choice label="Mode" options={schemes} value={appearance} onChange={setAppearance} />
			</ControlGroup>
			{/* As iOS's accessibility setting, a | and an O in every switch. They show anyway where the system asks for more contrast */}
			<ControlGroup label="Accessibility">
				<SwitchControl label="On/off labels" value={hasLabels} onChange={setLabels} />
			</ControlGroup>
			{hasCompose && (
				<ControlGroup label="Layout">
					<SwitchControl label="Compose" value={isComposing} onChange={turnCompose} />
				</ControlGroup>
			)}
		</div>
	);
}

// One section at a time, as an inspector, so the column has room for more of them. Icons, as the names don't fit the
// column side by side, with each name in a tooltip
const panels = [
	{ id: 'customisation', name: 'Customisation', icon: 'slider-horizontal-3' },
	{ id: 'theme', name: 'Theme', icon: 'paintpalette' },
	{ id: 'shadows', name: 'Shadows', icon: 'square-on-square' },
] as const;

type Panel = (typeof panels)[number]['id'];

/** The settings sections behind a row of icons */
export function SettingsPanels() {
	const [remembers, setPanel] = useState<Panel>(() => remembered('settings-panel', 'customisation'));
	// A section that's since gone, such as Appearance before it joined Customisation, shows the first in its place
	const panel = panels.some(({ id }) => id === remembers) ? remembers : 'customisation';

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
				{panels.map(({ id, name, icon }) => (
					<TooltipTrigger key={id}>
						<ToggleButton id={id} aria-label={name}>
							<Icon name={icon} />
						</ToggleButton>
						<Tooltip>{name}</Tooltip>
					</TooltipTrigger>
				))}
			</ToggleButtonGroup>
			{panel === 'customisation' && <Customisation />}
			<Suspense fallback={null}>
				{panel === 'theme' && <ThemeSettings />}
				{panel === 'shadows' && <ShadowSettings />}
			</Suspense>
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
					<DialogHeading size="body" className="min-w-0 flex-1 truncate [--dialog-heading-padding-right:0px] font-medium">Settings</DialogHeading>
				</div>
				<SettingsPanels />
			</Drawer>
		</div>
	);
}
