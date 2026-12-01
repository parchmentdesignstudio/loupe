import { useCallback, useContext, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { Dialog, type DialogProps, OverlayTriggerStateContext } from 'react-aria-components/Dialog';
import { Sheet, SheetBackdrop, SheetContent, SheetOverlay, type SheetOverlayProps } from 'react-aria-components/Sheet';
import { Modal, ModalOverlay, type ModalOverlayProps } from 'react-aria-components/Modal';
import { Overlay } from 'react-aria';
import { reducesMotion, useMediaQuery } from './media.js';
import { composeClassName, tv } from './tv.js';

export { SheetTrigger as DrawerTrigger } from 'react-aria-components/Sheet';

// A drawer is React Aria's Sheet, which moves by scrolling. Its fill is --drawer-surface, for what's in it to take, such
// as a bar that's the drawer's colour a little see-through. The backdrop’s fade and the step back of a drawer under
// another are keyframes in styles/theme.css, which it plays in time with the swipe. Overscroll padding sits outside
// the drawer’s size, hence box-content. What it holds is a column, so DialogActions can sit at its foot, with the
// dialog's padding kept between them and what's above
const drawer = tv({
	slots: {
		backdrop: 'data-[stack-index=0]:bg-(--drawer-backdrop,var(--color-scrim))',
		panel: 'z-1 box-content overflow-clip rounded-(--drawer-radius) bg-(--drawer-surface) [--drawer-surface:var(--drawer-fill,var(--color-overlay))] [--bleed:var(--overlay-bleed)] text-ink shadow-overlay [--shadow-overlay-color:var(--drawer-shadow)] outline-0 will-change-transform transform-[perspective(1000px)] forced-colors:bg-[Canvas]',
		content: 'relative box-border flex h-full flex-col overflow-hidden overscroll-auto [scrollbar-gutter:stable] p-(--dialog-padding) pb-[calc(var(--dialog-padding)_+_var(--sheet-scroll-padding-y))] outline-0 group-data-expanded/drawer:overflow-auto [&>:has(+[data-dialog-actions])]:mb-(--dialog-padding) *:data-dialog-actions:mt-auto',
	},
	variants: {
		position: {
			bottom: { panel: 'max-h-[calc(100%_-_2rem)] w-[calc(100%_-_1rem)] max-w-2xl origin-[center_-150px]' },
			top: { panel: 'max-h-[calc(100%_-_2rem)] w-[calc(100%_-_1rem)] max-w-2xl origin-[center_150px]' },
			center: { panel: 'max-h-[calc(100%_-_2rem)] w-[calc(100%_-_1rem)] max-w-2xl origin-[center_-150px]' },
			left: { panel: 'h-[calc(100%_-_1rem)] w-72 origin-[150px_center]' },
			right: { panel: 'h-[calc(100%_-_1rem)] w-72 origin-[-150px_center]' },
		},
	},
});

// A pushing drawer takes room in the page's row, at its start or end. What it holds keeps its full width, so it never
// rewraps itself. With reflow continuous, its width opens from 0, which moves the page over as it goes, and what it
// holds is pinned to its outer edge, so it slides in with that edge. With reflow once, its room is taken or given back
// the moment it opens or closes, so the page rewraps a single time, and the panel slides over on its own. What's marked
// data-drawer-follows glides from where it was to where the rewrap put it, in time with the panel, so the two move as
// one rather than the page jumping. The panel's box is clipped, so as it slides it never sticks out past the page.
// 350ms, as it's a large thing to move: long enough to follow, short enough not to wait on
const duration = 350;
const easing = 'cubic-bezier(.32,.72,0,1)';
// Where each element marked to follow a pushing drawer sits now
const where = () => new Map([...document.querySelectorAll<HTMLElement>('[data-drawer-follows]')].map((element) => [element, element.getBoundingClientRect()]));
// What follows, sent back to where it was measured and gliding on to where it is now
function glide(from: Map<HTMLElement, DOMRect>) {
	if (reducesMotion()) return;
	for (const [element, rect] of from) {
		if (!element.isConnected || typeof element.animate !== 'function') continue;
		for (const animation of element.getAnimations()) if (animation.id === 'drawer-follows') animation.cancel();
		const to = element.getBoundingClientRect();
		const x = rect.left - to.left;
		const y = rect.top - to.top;
		if (x || y) element.animate({ translate: [`${x}px ${y}px`, '0 0'] }, { duration, easing, id: 'drawer-follows' });
	}
}

/**
 * Changes an open pushing drawer's width, as change sets --drawer-push-width, in time with how it opens: the page
 * rewraps once, what follows glides to its new place, and the panel grows or shrinks from its inner edge over the same
 * 350ms. For the preview's own drawers, such as a chat that widens for a larger view, so it's not in the index
 */
export function resizePushDrawer(within: HTMLElement, change: () => void) {
	const panel = within.querySelector<HTMLElement>('[data-push-drawer-panel]');
	const from = where();
	const width = panel?.getBoundingClientRect().width;
	flushSync(change);
	glide(from);
	if (!panel || width == null || reducesMotion() || typeof panel.animate !== 'function') return;
	panel.animate({ width: [`${width}px`, `${panel.getBoundingClientRect().width}px`] }, { duration, easing });
}

const ease = 'duration-slow ease-[cubic-bezier(.32,.72,0,1)] motion-reduce:transition-none';
const pushDrawer = tv({
	slots: {
		aside: 'relative h-full shrink-0',
		panel: 'h-full w-(--drawer-push-width) overflow-hidden',
		sheet: 'h-full border-bleed/8 bg-(--drawer-surface) [--drawer-surface:var(--drawer-push-fill,var(--color-ground))] [--bleed:var(--ground-bleed)]',
		content: 'relative box-border flex h-full flex-col overflow-auto p-(--dialog-padding) outline-0 [&>:has(+[data-dialog-actions])]:mb-(--dialog-padding) *:data-dialog-actions:mt-auto',
	},
	variants: {
		reflow: {
			continuous: { aside: `flex overflow-hidden transition-[width] ${ease}`, panel: 'shrink-0' },
			once: { panel: 'pointer-events-none absolute inset-y-0', sheet: `pointer-events-auto transition-[translate] ${ease}` },
		},
		// The panel's pinned to the outer edge, so a change of width grows or shrinks it from the inner one
		position: {
			start: { panel: 'start-0', sheet: 'border-e' },
			end: { panel: 'end-0', sheet: 'border-s' },
		},
		isOpen: {
			true: { aside: 'w-(--drawer-push-width)' },
			false: { aside: 'w-0' },
		},
	},
	compoundVariants: [
		{ reflow: 'continuous', position: 'start', class: { aside: 'justify-end' } },
		{ reflow: 'continuous', position: 'end', class: { aside: 'justify-start' } },
		{ reflow: 'once', position: 'start', class: { panel: 'start-0' } },
		{ reflow: 'once', position: 'end', class: { panel: 'end-0' } },
		{ reflow: 'once', position: 'start', isOpen: false, class: { sheet: '-translate-x-full rtl:translate-x-full' } },
		{ reflow: 'once', position: 'end', isOpen: false, class: { sheet: 'translate-x-full rtl:-translate-x-full' } },
	],
});

// Tailwind's breakpoints, which a pushing drawer becomes an overlay below
const breakpoints = { md: '48rem', lg: '64rem', xl: '80rem' } as const;

export interface DrawerProps extends Omit<SheetOverlayProps, 'children'> {
	/** Names the drawer for screen readers, when there’s no DialogHeading inside */
	'aria-label'?: string;
	children?: DialogProps['children'];
	/**
	 * Overlay slides over the page and dims it. Push sits in the page's own row, at its start or end, and moves the page
	 * over as it opens, without covering it or keeping focus in. Below pushFrom it's an overlay, as there isn't the room
	 */
	mode?: 'overlay' | 'push';
	/** The window width a pushing drawer pushes from. Below it, it's an overlay */
	pushFrom?: keyof typeof breakpoints;
	/**
	 * How the page beside a pushing drawer rewraps. Once, it rewraps a single time as the drawer slides over, which suits
	 * text, and what's marked data-drawer-follows glides to its new place with the drawer. Continuous, it's squeezed as
	 * the drawer opens, rewrapping all the way, which suits a page of little text
	 */
	reflow?: 'once' | 'continuous';
}

/**
 * A panel that slides in from an edge of the screen, opened by the Button beside it in a DrawerTrigger. Over the page,
 * it swipes back out. Pushing the page aside, the Button closes it again, as does Escape
 */
export function Drawer({ mode = 'overlay', pushFrom = 'md', reflow, ...props }: DrawerProps) {
	const isWide = useMediaQuery(`(min-width: ${breakpoints[pushFrom]})`, true);
	if (mode === 'push' && isWide) return <PushDrawer {...props} reflow={reflow} />;
	return <OverlayDrawer {...props} position={mode === 'push' ? (props.position === 'start' || props.position === 'left' ? 'start' : 'end') : props.position} />;
}

// With a mouse or trackpad, a drawer slides on a transition rather than a scroll, as the browser times a smooth scroll
// itself, and Chrome takes the best part of a second. 300ms in on a fast start, 200ms out, and a transition so a
// drawer closed as it opens turns back from where it is. Touch keeps the Sheet, which swipes away with the finger
const slide = tv({
	slots: {
		overlay: 'group/drawer fixed inset-0 z-50 flex bg-(--drawer-backdrop,var(--color-scrim)) p-2 transition-opacity duration-300 ease-[cubic-bezier(.32,.72,0,1)] data-entering:opacity-0 data-exiting:opacity-0 data-exiting:duration-200 data-exiting:ease-[cubic-bezier(.4,0,1,1)] motion-reduce:transition-none',
		panel: 'flex flex-col overflow-clip rounded-(--drawer-radius) bg-(--drawer-surface) [--drawer-surface:var(--drawer-fill,var(--color-overlay))] [--bleed:var(--overlay-bleed)] [--sheet-scroll-padding-y:0px] text-ink shadow-overlay [--shadow-overlay-color:var(--drawer-shadow)] outline-0 transition-[translate] duration-300 ease-[cubic-bezier(.32,.72,0,1)] will-change-transform group-data-exiting/drawer:duration-200 group-data-exiting/drawer:ease-[cubic-bezier(.4,0,1,1)] motion-reduce:transition-none forced-colors:bg-[Canvas]',
		content: 'relative box-border flex min-h-0 flex-1 flex-col overflow-auto p-(--dialog-padding) outline-0 [&>:has(+[data-dialog-actions])]:mb-(--dialog-padding) *:data-dialog-actions:mt-auto',
	},
	variants: {
		position: {
			bottom: { overlay: 'items-end justify-center', panel: 'max-h-[calc(100%_-_2rem)] w-full max-w-2xl group-data-entering/drawer:translate-y-[calc(100%_+_1rem)] group-data-exiting/drawer:translate-y-[calc(100%_+_1rem)]' },
			top: { overlay: 'items-start justify-center', panel: 'max-h-[calc(100%_-_2rem)] w-full max-w-2xl group-data-entering/drawer:-translate-y-[calc(100%_+_1rem)] group-data-exiting/drawer:-translate-y-[calc(100%_+_1rem)]' },
			center: { overlay: 'items-center justify-center', panel: 'max-h-[calc(100%_-_2rem)] w-full max-w-2xl group-data-entering/drawer:translate-y-4 group-data-exiting/drawer:translate-y-4' },
			left: { overlay: 'justify-start', panel: 'h-full w-72 group-data-entering/drawer:-translate-x-[calc(100%_+_1rem)] group-data-exiting/drawer:-translate-x-[calc(100%_+_1rem)]' },
			right: { overlay: 'justify-end', panel: 'h-full w-72 group-data-entering/drawer:translate-x-[calc(100%_+_1rem)] group-data-exiting/drawer:translate-x-[calc(100%_+_1rem)]' },
		},
	},
});

function SlideDrawer({ children, 'aria-label': label, position = 'bottom', className, style, snapPoints: _snapPoints, swipeDirection: _swipe, preventDismissal, ...props }: Omit<DrawerProps, 'mode' | 'pushFrom' | 'reflow'>) {
	const rtl = typeof document !== 'undefined' && document.dir === 'rtl';
	const side = position === 'start' ? (rtl ? 'right' : 'left') : position === 'end' ? (rtl ? 'left' : 'right') : position;
	const slots = slide({ position: side });
	return (
		<ModalOverlay {...(props as ModalOverlayProps)} style={undefined} isDismissable={!preventDismissal} isKeyboardDismissDisabled={preventDismissal} className={composeClassName(typeof className === 'string' ? className : undefined, slots.overlay())}>
			<Modal style={typeof style === 'function' ? undefined : style} className={slots.panel()}>
				<Dialog aria-label={label} className={slots.content()}>
					{children}
				</Dialog>
			</Modal>
		</ModalOverlay>
	);
}

function OverlayDrawer(props: Omit<DrawerProps, 'mode' | 'pushFrom' | 'reflow'>) {
	const hasPointer = useMediaQuery('(pointer: fine)', true);
	return hasPointer ? <SlideDrawer {...props} /> : <SheetDrawer {...props} />;
}

function SheetDrawer({ children, 'aria-label': label, style, ...props }: Omit<DrawerProps, 'mode' | 'pushFrom' | 'reflow'>) {
	const slots = drawer();
	return (
		<SheetOverlay {...props} style={undefined} className={composeClassName(props.className, 'group/drawer z-50')}>
			<SheetBackdrop className={slots.backdrop()} swipeAnimation="drawer-backdrop" swipeAnimationRange={props.snapPoints ? { start: props.snapPoints.length - 1 } : undefined} />
			<Sheet overscrollPadding stackAnimation="drawer-scale-back" style={style} className={({ position }) => drawer({ position }).panel()}>
				<SheetContent aria-label={label} className={slots.content()}>
					{children}
				</SheetContent>
			</Sheet>
		</SheetOverlay>
	);
}

function PushDrawer({ children, 'aria-label': label, isOpen: givenOpen, defaultOpen = false, onOpenChange, position = 'end', reflow = 'once', className }: Omit<DrawerProps, 'mode' | 'pushFrom'>) {
	// In a DrawerTrigger, it shares the trigger's open state, so its Button toggles it and is marked expanded. Otherwise
	// it's open as isOpen says, or as it was last left
	const trigger = useContext(OverlayTriggerStateContext);
	const [ownOpen, setOwnOpen] = useState(defaultOpen);
	const isOwn = givenOpen != null || trigger == null;
	const isOpen = isOwn ? (givenOpen ?? ownOpen) : trigger.isOpen;
	const setOpen = useCallback(
		(next: boolean) => {
			if (isOwn) {
				setOwnOpen(next);
				onOpenChange?.(next);
			} else trigger.setOpen(next);
		},
		[isOwn, onOpenChange, trigger],
	);
	const side = position === 'start' || position === 'left' ? 'start' : 'end';

	// With reflow once, where what follows sits is measured in commit before the width changes (via appliedOpen), then
	// once the room is taken or given back, what moved is sent back to where it was and glides on. A glide cut short by
	// another toggle goes on from wherever it had got to
	const [appliedOpen, setAppliedOpen] = useState(isOpen);
	const pendingFrom = useRef<Map<HTMLElement, DOMRect> | null>(null);
	useLayoutEffect(() => {
		if (appliedOpen !== isOpen) {
			pendingFrom.current = reflow === 'once' ? where() : null;
			const commit = () => setAppliedOpen(isOpen);
			commit();
			return;
		}
		if (pendingFrom.current) {
			const from = pendingFrom.current;
			pendingFrom.current = null;
			glide(from);
		}
	}, [appliedOpen, isOpen, reflow]);
	const slots = pushDrawer({ position: side, isOpen: appliedOpen, reflow });

	const overlayState = useMemo(
		() => ({ isOpen, setOpen, open: () => setOpen(true), close: () => setOpen(false), toggle: () => setOpen(!isOpen), point: null, setPoint: () => {} }),
		[isOpen, setOpen],
	);

	// What it holds stays until it has slid shut, then goes, so the dialog in it takes focus afresh each time it opens.
	// What slides is the aside, or with reflow once the panel. With reduced motion there's no slide to wait for
	const aside = useRef<HTMLElement>(null);
	const sheet = useRef<HTMLDivElement>(null);
	const [container, setContainer] = useState<HTMLDivElement | null>(null);
	const [isMounted, setMounted] = useState(isOpen);
	if (isOpen && !isMounted) setMounted(true);
	const opener = useRef<Element | null>(null);
	useLayoutEffect(() => {
		const element = aside.current;
		if (!element) return;
		if (isOpen) {
			opener.current = document.activeElement;
			return;
		}
		// Focus goes back to what opened it, before inert would drop it on the page
		if (element.contains(document.activeElement) && opener.current instanceof HTMLElement) opener.current.focus();
		const slider = reflow === 'once' ? sheet.current : element;
		if (!slider) return setMounted(false);
		const { transitionProperty, transitionDuration } = getComputedStyle(slider);
		if (transitionProperty === 'none' || !transitionDuration || transitionDuration === '0s') setMounted(false);
	}, [isOpen, reflow]);

	// Escape closes it from anywhere inside. It's listened for on the aside, as the dialog takes no key handlers
	const close = useRef(() => setOpen(false));
	useLayoutEffect(() => {
		close.current = () => setOpen(false);
	});
	useLayoutEffect(() => {
		const element = aside.current;
		if (!element) return;
		const onKeyDown = (event: KeyboardEvent) => {
			if (event.key !== 'Escape') return;
			event.stopPropagation();
			close.current();
		};
		element.addEventListener('keydown', onKeyDown);
		return () => element.removeEventListener('keydown', onKeyDown);
	}, []);

	return (
		<aside
			ref={aside}
			inert={!isOpen}
			aria-label={label}
			onTransitionEnd={(event) => event.target === (reflow === 'once' ? sheet.current : event.currentTarget) && !isOpen && setMounted(false)}
			className={slots.aside({ className: typeof className === 'string' ? className : undefined })}
		>
			<div data-push-drawer-panel className={slots.panel()}>
				<div
					ref={(element) => {
						sheet.current = element;
						setContainer(element);
					}}
					className={slots.sheet()}
				>
					{/* In a DrawerTrigger, every button inside would also toggle the drawer, as the trigger's press handling reaches
					    down to them. An Overlay stops it there, as it does for React Aria's own overlays. Its focus handling is
					    left off, as a pushing drawer doesn't keep focus in */}
					{isMounted && container && (
						<Overlay portalContainer={container} disableFocusManagement>
							<OverlayTriggerStateContext.Provider value={overlayState}>
								<Dialog aria-label={label} className={slots.content()}>
									{children}
								</Dialog>
							</OverlayTriggerStateContext.Provider>
						</Overlay>
					)}
				</div>
			</div>
		</aside>
	);
}
