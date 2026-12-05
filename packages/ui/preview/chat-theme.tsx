import { type CSSProperties, useCallback, useLayoutEffect, useRef, useSyncExternalStore } from 'react';
import type { IconName } from '@parchment/icons';
import { Icon } from '@parchment/icons/react';
import { Button as AriaButton } from 'react-aria-components/Button';
import { Approval, Button, Card, ColorSwatch, Tooltip, TooltipTrigger } from '../src/index.js';
import { reducesMotion } from '../src/media.js';
import { type Name, hex } from './brand.js';
import { marks } from './logo.js';

// Chat customisation: keep the assistant mark full size, let you swap between the Parchment logo and a curated set of
// @parchment/icons, and tint it with brand colours. Layer 1 tints the mark's primary colour and the user's bubble fill;
// icons with a second tone (such as the Parchment logo's page curl) unlock Layer 2 for the curl and bubble text colour

export interface ChatIconOption {
	id: string;
	label: string;
	/** Undefined for the Parchment logo; an @parchment/icons name otherwise */
	icon?: IconName;
	/** Whether the icon has a second colourable part (e.g. the Parchment page curl), unlocking Layer 2 tint */
	dualTint?: boolean;
}

export const chatIcons: ChatIconOption[] = [
	{ id: 'parchment', label: 'Parchment', dualTint: true },
	{ id: 'sparkles', label: 'Sparkles', icon: 'sparkles' },
	{ id: 'bee', label: 'Bee', icon: 'bee' },
	{ id: 'rocket', label: 'Rocket', icon: 'rocket' },
	{ id: 'lightbulb', label: 'Lightbulb', icon: 'lightbulb' },
	{ id: 'moon-stars', label: 'Moon & stars', icon: 'moon-stars' },
	{ id: 'cloud-sun', label: 'Cloud & sun', icon: 'cloud-sun' },
	{ id: 'sailboat', label: 'Sailboat', icon: 'sailboat' },
	{ id: 'paintpalette', label: 'Palette', icon: 'paintpalette' },
	{ id: 'books-vertical', label: 'Books', icon: 'books-vertical' },
	{ id: 'microscope', label: 'Microscope', icon: 'microscope' },
	{ id: 'globe', label: 'Globe', icon: 'globe' },
	{ id: 'paperplane', label: 'Paper plane', icon: 'paperplane' },
	{ id: 'puzzlepiece', label: 'Puzzle', icon: 'puzzlepiece' },
	{ id: 'bolt', label: 'Bolt', icon: 'bolt' },
	{ id: 'star', label: 'Star', icon: 'star' },
	{ id: 'heart', label: 'Heart', icon: 'heart' },
	{ id: 'bubble-ellipsis-message', label: 'Chat bubble', icon: 'bubble-ellipsis-message' },
];

export const brandTintOptions: Name[] = [
	'Marigold',
	'Apricot',
	'Rose',
	'Claret',
	'Olive',
	'Slate',
	'Pine',
	'Green',
	'Teal',
	'Sky',
	'Blue',
	'Violet',
	'Pink',
];

export interface ChatTheme {
	icon: string;
	tint: Name | null;
	tint2: Name | null;
}

export const defaultChatTheme: ChatTheme = { icon: 'parchment', tint: null, tint2: null };

export const chatIconOf = (id: string) => chatIcons.find((each) => each.id === id) ?? chatIcons[0];

/** Layer 2 is active only when the selected icon supports dual tinting */
const activeTint2 = (theme: ChatTheme) => (chatIconOf(theme.icon).dualTint ? theme.tint2 : null);

const STORAGE_KEY = 'loupe:chat-theme';
const listeners = new Set<() => void>();
let cachedRaw: string | null | undefined;
let cachedTheme: ChatTheme = defaultChatTheme;

function readStored(): ChatTheme {
	if (typeof window === 'undefined') return defaultChatTheme;
	try {
		const raw = localStorage.getItem(STORAGE_KEY);
		if (raw === cachedRaw) return cachedTheme;
		cachedRaw = raw;
		if (!raw) {
			cachedTheme = defaultChatTheme;
			return cachedTheme;
		}
		const parsed = JSON.parse(raw) as Partial<ChatTheme>;
		const icon = chatIcons.some((item) => item.id === parsed.icon) ? parsed.icon! : 'parchment';
		const tint = parsed.tint && brandTintOptions.includes(parsed.tint) ? parsed.tint : null;
		const tint2 = parsed.tint2 && brandTintOptions.includes(parsed.tint2) ? parsed.tint2 : null;
		cachedTheme = { icon, tint, tint2 };
		return cachedTheme;
	} catch {
		return defaultChatTheme;
	}
}

const subscribeTheme = (onChange: () => void) => {
	listeners.add(onChange);
	return () => {
		listeners.delete(onChange);
	};
};

/** Shared chat theme across screens/chat and blocks/chat, remembered in localStorage */
export function useChatTheme() {
	const theme = useSyncExternalStore(subscribeTheme, readStored, () => defaultChatTheme);
	const setTheme = useCallback((next: ChatTheme | ((current: ChatTheme) => ChatTheme)) => {
		const resolved = typeof next === 'function' ? next(readStored()) : next;
		const isDefault = resolved.icon === 'parchment' && !resolved.tint && !resolved.tint2;
		const raw = isDefault ? null : JSON.stringify(resolved);
		cachedRaw = raw;
		cachedTheme = isDefault ? defaultChatTheme : resolved;
		try {
			if (raw === null) localStorage.removeItem(STORAGE_KEY);
			else localStorage.setItem(STORAGE_KEY, raw);
		} catch {}
		for (const notify of listeners) notify();
	}, []);
	return [theme, setTheme] as const;
}

/** Full-size Parchment mark or chosen @parchment/icons icon, coloured by Layer 1 (and Layer 2 for the page curl) */
export function ChatMark({ option, tint, tint2, size = 32 }: { option: ChatIconOption; tint?: Name | null; tint2?: Name | null; size?: number }) {
	const primary = tint ? hex(tint) : 'currentColor';
	if (!option.icon) {
		const { curl: curlPath, page: pagePath } = marks[24];
		const curl = option.dualTint && tint2 ? hex(tint2) : undefined;
		return (
			<svg aria-hidden="true" viewBox="0 0 24 24" style={{ width: size, height: size, color: primary }} className="shrink-0">
				<path d={curlPath} fill={curl ?? 'currentColor'} opacity={curl ? 1 : 0.24} />
				<path d={pagePath} fill="currentColor" />
			</svg>
		);
	}
	return (
		<span aria-hidden="true" style={{ width: size, height: size, color: primary }} className="inline-flex shrink-0 items-center justify-center [&>svg]:size-full">
			<Icon name={option.icon} />
		</span>
	);
}

/** Legible foreground shade derived from a brand colour: keeps dark colours as-is in light mode and lifts them in dark mode */
const bubbleTextColor = (color: string) => `light-dark(oklch(from ${color} min(l, 0.44) c h), oklch(from ${color} max(l, 0.82) c h))`;

/** CSS custom properties applied to the chat container (bubble fill, optional bubble text, and accent) */
export function chatThemeStyle(theme: ChatTheme): CSSProperties | undefined {
	const t1 = theme.tint ? hex(theme.tint) : undefined;
	const secondary = activeTint2(theme);
	const t2 = secondary ? hex(secondary) : undefined;
	if (!t1 && !t2) return undefined;
	const style: Record<string, string> = {
		'--color-accent': t2 ?? t1!,
	};
	if (t1) {
		style['--message-fill'] = `light-dark(color-mix(in oklab, ${t1} 16%, transparent), color-mix(in oklab, ${t1} 24%, transparent))`;
	}
	if (t2) {
		style['--chat-bubble-text'] = bubbleTextColor(t2);
	}
	return style as CSSProperties;
}

/** Extra class on user Message bubbles so Layer 2 colours the bubble foreground text */
export const chatBubbleClass = (theme: ChatTheme) => (activeTint2(theme) ? 'text-(color:--chat-bubble-text)!' : undefined);

/** Whether the chat currently has any active tint (respecting single vs dual-tint icons) */
export const hasChatTint = (theme: ChatTheme) => Boolean(theme.tint || activeTint2(theme));

/** The clickable chat mark kept full size, with a muted outline-button hover */
export function ChatLogoButton({ theme, isOpen, onPress, size = 'large' }: { theme: ChatTheme; isOpen: boolean; onPress: () => void; size?: 'large' | 'small' }) {
	const option = chatIconOf(theme.icon);
	const markSize = size === 'large' ? 32 : 18;
	const box = size === 'large' ? 'size-11 rounded-xl -ms-1.5' : 'size-7 rounded-md';
	return (
		<TooltipTrigger delay={300}>
			<AriaButton
				aria-label="Customise chat appearance"
				aria-expanded={isOpen}
				onPress={onPress}
				className={[
					'inline-flex shrink-0 cursor-default items-center justify-center text-ink outline-offset-2 outline-ink transition-[background-color,box-shadow,scale] duration-fast ease-standard focus-visible:outline-2 motion-reduce:transition-none',
					'hover:bg-bleed/4 hover:shadow-[0_0_0_1px_var(--edge)] data-hovered:bg-bleed/4 data-hovered:shadow-[0_0_0_1px_var(--edge)] data-pressed:scale-[0.97]',
					isOpen && 'bg-bleed/4 shadow-[0_0_0_1px_var(--edge)]',
					box,
				]
					.filter(Boolean)
					.join(' ')}
			>
				<ChatMark option={option} tint={theme.tint} tint2={activeTint2(theme)} size={markSize} />
			</AriaButton>
			<Tooltip placement="top">{isOpen ? 'Customiser is open' : 'Customise chat…'}</Tooltip>
		</TooltipTrigger>
	);
}

function TintRow({ label, value, onChange }: { label: string; value: Name | null; onChange: (next: Name | null) => void }) {
	return (
		<div className="flex flex-col gap-1.5">
			<div className="flex items-center justify-between gap-2 text-label">
				<span className="font-medium text-ink">{label}</span>
				<span className="text-muted">{value ?? 'None'}</span>
			</div>
			<div className="flex flex-wrap items-center gap-1.5">
				<TooltipTrigger delay={300}>
					<AriaButton
						aria-label={`${label}: None`}
						aria-pressed={value === null}
						onPress={() => onChange(null)}
						className={[
							'relative flex size-6 cursor-default items-center justify-center rounded-sm bg-panel text-label text-muted outline-offset-2 outline-ink inset-ring inset-ring-bleed/16 transition-[scale,box-shadow] duration-fast ease-standard focus-visible:outline-2 data-pressed:scale-95',
							value === null && 'ring-2 ring-ink ring-offset-1 ring-offset-raised',
						]
							.filter(Boolean)
							.join(' ')}
					>
						<span aria-hidden="true" className="h-px w-3.5 -rotate-45 bg-muted/70" />
					</AriaButton>
					<Tooltip>None</Tooltip>
				</TooltipTrigger>
				{brandTintOptions.map((name) => {
					const active = value === name;
					return (
						<TooltipTrigger key={name} delay={300}>
							<AriaButton
								aria-label={`${label}: ${name}`}
								aria-pressed={active}
								onPress={() => onChange(active ? null : name)}
								className={[
									'block size-6 cursor-default rounded-sm outline-offset-2 outline-ink transition-[scale,box-shadow] duration-fast ease-standard focus-visible:outline-2 data-pressed:scale-95',
									active && 'ring-2 ring-ink ring-offset-1 ring-offset-raised',
								]
									.filter(Boolean)
									.join(' ')}
							>
								<ColorSwatch color={hex(name)} size="fill" />
							</AriaButton>
							<Tooltip>{name}</Tooltip>
						</TooltipTrigger>
					);
				})}
			</div>
		</div>
	);
}

/** Whether two chat themes produce the same visible appearance */
export const sameChatTheme = (a: ChatTheme, b: ChatTheme) => a.icon === b.icon && a.tint === b.tint && activeTint2(a) === activeTint2(b);

/** Concise summary for the settled Activity line left in chat history when changes are applied */
export function describeChatTheme(theme: ChatTheme) {
	const option = chatIconOf(theme.icon);
	const secondary = activeTint2(theme);
	if (theme.icon === 'parchment' && !theme.tint && !secondary) return 'Reset chat appearance';
	const tints = theme.tint && secondary ? `${theme.tint} & ${secondary}` : (theme.tint ?? secondary);
	return tints ? `Updated chat to ${option.label} · ${tints}` : `Updated chat icon to ${option.label}`;
}

export interface CustomisationEntry {
	id: string;
	/** Snapshot before editing, restored on Cancel and compared on Done */
	before: ChatTheme;
	outcome?: 'approved';
	outcomeLabel?: string;
	/** Folding shut without leaving a history entry (cancelled or unchanged) */
	isDismissing?: boolean;
}

/** Inline chat customiser built on Approval: live-edits the chat while open, folds smoothly into a quiet Activity line
    when changes are saved, or folds away cleanly when cancelled or unchanged */
export function ChatCustomiser({
	theme,
	onChange,
	outcome,
	outcomeLabel,
	isDismissing = false,
	showBubblePreview = false,
	onApprove,
	onDeny,
	onDismissed,
}: {
	theme: ChatTheme;
	onChange: (next: ChatTheme) => void;
	outcome?: 'approved';
	outcomeLabel?: string;
	isDismissing?: boolean;
	/** Show a small tinted bubble sample in the card header when the thread has no user messages yet */
	showBubblePreview?: boolean;
	onApprove: () => void;
	onDeny: () => void;
	onDismissed?: () => void;
}) {
	const option = chatIconOf(theme.icon);
	const secondary = activeTint2(theme);
	const isDefault = theme.icon === 'parchment' && !theme.tint && !secondary;
	const trackRef = useRef<HTMLDivElement>(null);

	useLayoutEffect(() => {
		if (!isDismissing || !onDismissed) return;
		if (reducesMotion()) {
			onDismissed();
			return;
		}
		const element = trackRef.current;
		if (!element) return;
		const { transitionDuration } = getComputedStyle(element);
		if (!transitionDuration || transitionDuration === '0s') onDismissed();
	}, [isDismissing, onDismissed]);

	const previewBubbleStyle: CSSProperties = {
		...(theme.tint
			? { backgroundColor: `light-dark(color-mix(in oklab, ${hex(theme.tint)} 16%, transparent), color-mix(in oklab, ${hex(theme.tint)} 24%, transparent))` }
			: undefined),
		...(secondary ? { color: bubbleTextColor(hex(secondary)) } : undefined),
	};

	return (
		<div
			ref={trackRef}
			data-dismissing={isDismissing ? '' : undefined}
			onTransitionEnd={(event) => {
				if (isDismissing && event.target === event.currentTarget && event.propertyName === 'grid-template-rows') onDismissed?.();
			}}
			className="grid grid-rows-[1fr] transition-[grid-template-rows] duration-slow ease-move motion-reduce:transition-none data-dismissing:grid-rows-[0fr] data-dismissing:overflow-clip"
		>
			<div
				inert={isDismissing}
				className={[
					'min-h-0 origin-top transition-[opacity,scale] duration-fast ease-exit motion-reduce:transition-none',
					isDismissing && 'scale-[0.985] opacity-0',
				]
					.filter(Boolean)
					.join(' ')}
			>
				<Approval
					outcome={outcome}
					outcomeLabel={outcomeLabel}
					approveLabel="Done"
					denyLabel="Cancel"
					onApprove={onApprove}
					onDeny={onDeny}
					details={
						<Card className="gap-4">
							<div className="flex flex-wrap items-center justify-between gap-3 border-b border-bleed/8 pb-3">
								<div className="flex min-w-0 items-center gap-2.5">
									<ChatMark option={option} tint={theme.tint} tint2={secondary} size={28} />
									<div className="flex min-w-0 flex-col">
										<span className="truncate text-control font-medium text-ink">{option.label}</span>
										<span className="truncate text-label text-muted">
											{theme.tint && secondary ? `${theme.tint} + ${secondary}` : (theme.tint ?? secondary ?? 'Neutral tint')}
										</span>
									</div>
								</div>
								<div className="flex items-center gap-2">
									{showBubblePreview && (
										<span style={previewBubbleStyle} className="shrink-0 rounded-(--message-radius) bg-bleed/8 px-3 py-1.5 text-label text-ink">
											Message preview
										</span>
									)}
									{!isDefault && (
										<Button size="small" variant="ghost" onPress={() => onChange(defaultChatTheme)}>
											Reset
										</Button>
									)}
								</div>
							</div>

							<div className="flex flex-col gap-1.5">
								<span className="text-label font-medium text-ink">Chat icon</span>
								<div className="flex flex-wrap gap-1">
									{chatIcons.map((item) => {
										const active = theme.icon === item.id;
										return (
											<TooltipTrigger key={item.id} delay={300}>
												<AriaButton
													aria-label={item.label}
													aria-pressed={active}
													onPress={() => onChange({ ...theme, icon: item.id })}
													className={[
														'inline-flex size-9 cursor-default items-center justify-center rounded-lg text-muted outline-offset-2 outline-ink transition-[background-color,color,box-shadow,scale] duration-fast ease-standard hover:bg-bleed/4 hover:text-ink focus-visible:outline-2 data-pressed:scale-95',
														active && 'bg-bleed/8 text-ink shadow-[0_0_0_1px_var(--edge)]',
													]
														.filter(Boolean)
														.join(' ')}
												>
													<ChatMark option={item} tint={active ? theme.tint : null} tint2={active && item.dualTint ? theme.tint2 : null} size={18} />
												</AriaButton>
												<Tooltip>{item.label}</Tooltip>
											</TooltipTrigger>
										);
									})}
								</div>
							</div>

							<TintRow label={option.dualTint ? 'Tint · Primary' : 'Tint'} value={theme.tint} onChange={(tint) => onChange({ ...theme, tint })} />
							{option.dualTint && <TintRow label="Tint · Curl & bubble text" value={theme.tint2} onChange={(tint2) => onChange({ ...theme, tint2 })} />}
						</Card>
					}
				>
					Chat appearance
				</Approval>
			</div>
		</div>
	);
}
