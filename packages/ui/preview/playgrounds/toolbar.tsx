import { Fragment, useState } from 'react';
import type { IconName } from '@parchment/icons';
import { Icon } from '@parchment/icons/react';
import { Button, Keyboard, Menu, MenuItem, MenuSeparator, MenuTrigger, Separator, ToggleButton, ToggleButtonGroup, Toolbar, Tooltip, TooltipTrigger } from '../../src/index.js';
import { Choice, ControlGroup, Playground, SwitchControl, longWords, pick, sampleWords, solidIcons, useRemembered } from '../playground.js';

const counts = { few: 3, some: 6, many: 14 } as const;
const contents = ['icons', 'labels', 'both'] as const;
const surfaces = ['plain', 'floating'] as const;
const orientations = ['horizontal', 'vertical'] as const;
const texts = ['short', 'long'] as const;
const variants = ['ghost', 'secondary', 'outline'] as const;
const sizes = ['medium', 'small'] as const;
const starters: IconName[] = ['arrow-uturn-left', 'arrow-uturn-right', 'text-alignleft', 'text-aligncenter', 'text-alignright', 'link', 'paperclip', 'magnifyingglass', 'square-and-arrow-up', 'pencil-tip', 'ruler', 'frame', 'component', 'magnet'];

export function ToolbarPlayground() {
	const [orientation, setOrientation] = useRemembered('orientation', 'horizontal', orientations);
	const [surface, setSurface] = useRemembered('surface', 'plain', surfaces);
	const [count, setCount] = useRemembered('count', 'some', Object.keys(counts) as (keyof typeof counts)[]);
	const [content, setContent] = useRemembered('content', 'icons', contents);
	const [text, setText] = useRemembered('text', 'short', texts);
	const [variant, setVariant] = useRemembered('variant', 'ghost', variants);
	const [size, setSize] = useRemembered('size', 'medium', sizes);
	const [hasTools, setTools] = useRemembered('hasTools', true);
	const [hasSeparators, setSeparators] = useRemembered('hasSeparators', true);
	const [hasDisabled, setDisabled] = useRemembered('hasDisabled', false);
	const [isFocused, setFocused] = useRemembered('isFocused', false);
	const [icons, setIcons] = useState<IconName[]>(starters);
	const isIcons = content === 'icons';
	const label = (index: number) => (text === 'long' && index === 1 ? longWords : sampleWords[index % sampleWords.length]);
	const shuffle = () => {
		const names = solidIcons();
		setOrientation(Math.random() < 0.25 ? 'vertical' : 'horizontal');
		setSurface(pick(surfaces));
		setCount(pick(Object.keys(counts) as (keyof typeof counts)[]));
		setContent(pick(contents));
		setText(Math.random() < 0.3 ? 'long' : 'short');
		setVariant(pick(variants));
		setSize(pick(sizes));
		setTools(Math.random() < 0.6);
		setSeparators(Math.random() < 0.7);
		setDisabled(Math.random() < 0.3);
		setIcons(Array.from({ length: counts.many }, () => pick(names)));
	};
	return (
		<Playground
			onRandom={shuffle}
			controls={
				<>
					<ControlGroup label="Content">
						<Choice label="Buttons" options={Object.keys(counts) as (keyof typeof counts)[]} value={count} onChange={setCount} />
						<Choice label="Content" options={contents} value={content} onChange={setContent} />
						<Choice label={isIcons ? 'Label, read out' : 'Label'} options={texts} value={text} onChange={setText} />
						<SwitchControl label="Tool group" value={hasTools} onChange={setTools} />
						<SwitchControl label="Separators" value={hasSeparators} onChange={setSeparators} />
					</ControlGroup>
					<ControlGroup label="Appearance">
						<Choice label="Orientation" options={orientations} value={orientation} onChange={setOrientation} />
						<Choice label="Surface" options={surfaces} value={surface} onChange={setSurface} />
						<Choice label="Variant" options={variants} value={variant} onChange={setVariant} />
						<Choice label="Size" options={sizes} value={size} onChange={setSize} />
					</ControlGroup>
					<ControlGroup label="State">
						<SwitchControl label="Focused" value={isFocused} onChange={setFocused} />
						<SwitchControl label="A disabled button" value={hasDisabled} onChange={setDisabled} />
					</ControlGroup>
				</>
			}
		>
			<Toolbar
				aria-label="Editing"
				orientation={orientation}
				className={['max-w-full', surface === 'floating' && 'rounded-xl bg-overlay p-1 shadow-floating [--bleed:var(--overlay-bleed)]'].filter(Boolean).join(' ')}
			>
				{hasTools && (
					<>
						<ToggleButtonGroup aria-label="Tool" orientation={orientation} size={size} defaultSelectedKeys={['select']}>
							<ToggleButton id="select" aria-label="Select">
								<Icon name="cursorarrow" />
							</ToggleButton>
							<ToggleButton id="pan" aria-label="Pan">
								<Icon name="arrow-up-and-down-and-arrow-left-and-right" />
							</ToggleButton>
							<ToggleButton id="draw" aria-label="Draw">
								<Icon name="scribble" />
							</ToggleButton>
						</ToggleButtonGroup>
						{hasSeparators && <Separator />}
					</>
				)}
				{icons.slice(0, counts[count]).map((name, index) => (
					<Fragment key={index}>
						{hasSeparators && index > 0 && index % 3 === 0 && <Separator />}
						<Button
							variant={variant}
							size={size}
							shape={isIcons ? 'full' : undefined}
							aria-label={isIcons ? label(index) : undefined}
							start={content === 'both' ? <Icon name={name} /> : undefined}
							isDisabled={hasDisabled && index === 1}
							data-show-focus={(isFocused && index === 0) || undefined}
						>
							{isIcons ? <Icon name={name} /> : label(index)}
						</Button>
					</Fragment>
				))}
			</Toolbar>
		</Playground>
	);
}

// Tools, history and zoom, as in the device tool's toolbar
export function Editing({ className }: { className?: string }) {
	const [zoom, setZoom] = useState(100);
	return (
		<Toolbar aria-label="Editing" className={className}>
			<ToggleButtonGroup aria-label="Tool" defaultSelectedKeys={['select']}>
				<TooltipTrigger delay={300}>
					<ToggleButton id="select" aria-label="Select">
						<Icon name="cursorarrow" />
					</ToggleButton>
					<Tooltip>
						Select
						<Keyboard>V</Keyboard>
					</Tooltip>
				</TooltipTrigger>
				<TooltipTrigger delay={300}>
					<ToggleButton id="pan" aria-label="Pan">
						<Icon name="arrow-up-and-down-and-arrow-left-and-right" />
					</ToggleButton>
					<Tooltip>
						Pan
						<Keyboard>H</Keyboard>
					</Tooltip>
				</TooltipTrigger>
			</ToggleButtonGroup>
			<Separator />
			<TooltipTrigger delay={300}>
				<Button variant="ghost" shape="full" aria-label="Undo">
					<Icon name="arrow-uturn-left" />
				</Button>
				<Tooltip>
					Undo
					<Keyboard>⌘Z</Keyboard>
				</Tooltip>
			</TooltipTrigger>
			<TooltipTrigger delay={300}>
				<Button variant="ghost" shape="full" aria-label="Redo">
					<Icon name="arrow-uturn-right" />
				</Button>
				<Tooltip>
					Redo
					<Keyboard>⇧⌘Z</Keyboard>
				</Tooltip>
			</TooltipTrigger>
			<Separator />
			<MenuTrigger>
				<Button variant="ghost" aria-label={`Zoom, ${zoom}%`}>
					<span className="tabular-nums">{zoom}%</span>
				</Button>
				<Menu placement="bottom" onAction={(key) => setZoom(key === 'fit' ? 64 : Number(key))}>
					<MenuItem id="fit" textValue="Zoom to fit">
						Zoom to fit
						<Keyboard>⇧1</Keyboard>
					</MenuItem>
					<MenuSeparator />
					<MenuItem id="50">50%</MenuItem>
					<MenuItem id="100" textValue="100%">
						100%
						<Keyboard>⇧0</Keyboard>
					</MenuItem>
					<MenuItem id="200">200%</MenuItem>
				</Menu>
			</MenuTrigger>
		</Toolbar>
	);
}
