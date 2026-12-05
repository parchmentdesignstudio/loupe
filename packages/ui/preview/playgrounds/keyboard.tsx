import { Icon } from '@parchment/icons/react';
import { Button, Keyboard, Menu, MenuItem, MenuSeparator, MenuTrigger, Tooltip, TooltipTrigger } from '../../src/index.js';
import { Choice, ControlGroup, Playground, TextControl, pick, useRemembered } from '../playground.js';

const contexts = ['alone', 'sentence', 'tooltip', 'menu'] as const;
const variants = ['raised', 'plain'] as const;
const sizes = { label: 'text-label', control: 'text-control', body: 'text-body', title: 'text-title' } as const;
const shortcuts = ['⌘Z', '⇧⌘Z', '⌥⌘I', 'Space', 'Esc', 'Return', 'Ctrl Alt Shift Delete', '?'];
type Context = (typeof contexts)[number];
type Size = keyof typeof sizes;
type Variant = (typeof variants)[number];

// A tooltip's and a menu's shortcuts are plain, and everywhere else they're raised keys
const variantIn = (context: Context): Variant => (context === 'tooltip' || context === 'menu' ? 'plain' : 'raised');

// The tooltip and the menu are held open and drawn in a layer of their own, so they sit on the page whatever the ground
export function KeyboardPlayground() {
	const [shortcut, setShortcut] = useRemembered('shortcut', '⌘Z');
	const [context, setContext] = useRemembered('context', 'sentence', contexts);
	const [size, setSize] = useRemembered('size', 'body', Object.keys(sizes) as Size[]);
	const [variant, setVariant] = useRemembered('variant', 'raised', variants);
	const moveTo = (next: Context) => {
		setContext(next);
		setVariant(variantIn(next));
	};
	const shuffle = () => {
		setShortcut(pick(shortcuts));
		moveTo(pick(contexts));
		setSize(pick(Object.keys(sizes) as Size[]));
	};
	return (
		<Playground
			onRandom={shuffle}
			preview={
				<>
					<Choice label="In" options={contexts} value={context} onChange={moveTo} />
					{(context === 'alone' || context === 'sentence') && <Choice label="Text size" options={Object.keys(sizes) as Size[]} value={size} onChange={setSize} />}
				</>
			}
			controls={
				<>
					<ControlGroup label="Content">
						<TextControl label="Shortcut" value={shortcut} onChange={setShortcut} />
					</ControlGroup>
					<ControlGroup label="Appearance">
						<Choice label="Variant" options={variants} value={variant} onChange={setVariant} />
					</ControlGroup>
				</>
			}
		>
			{context === 'alone' && (
				<span className={sizes[size]}>
					<Keyboard variant={variant}>{shortcut}</Keyboard>
				</span>
			)}
			{context === 'sentence' && (
				<p className={`max-w-sm ${sizes[size]}`}>
					Press <Keyboard variant={variant}>{shortcut}</Keyboard> to undo the last change, or hold it down to keep stepping back through everything you’ve done since the file was opened.
				</p>
			)}
			{context === 'tooltip' && (
				<TooltipTrigger isOpen>
					<Button variant="secondary" shape="full" aria-label="Undo">
						<Icon name="arrow-uturn-left" />
					</Button>
					<Tooltip>
						Undo
						<Keyboard variant={variant}>{shortcut}</Keyboard>
					</Tooltip>
				</TooltipTrigger>
			)}
			{context === 'menu' && (
				<MenuTrigger isOpen>
					<Button variant="secondary">Edit</Button>
					<Menu>
						<MenuItem>
							Undo <Keyboard variant={variant}>{shortcut}</Keyboard>
						</MenuItem>
						<MenuItem>
							Redo <Keyboard variant={variant}>⇧⌘Z</Keyboard>
						</MenuItem>
						<MenuSeparator />
						<MenuItem>
							Group <Keyboard variant={variant}>⌘G</Keyboard>
						</MenuItem>
						<MenuItem>
							Ungroup <Keyboard variant={variant}>⇧⌘G</Keyboard>
						</MenuItem>
						<MenuItem>
							Delete <Keyboard variant={variant}>⌫</Keyboard>
						</MenuItem>
					</Menu>
				</MenuTrigger>
			)}
		</Playground>
	);
}
