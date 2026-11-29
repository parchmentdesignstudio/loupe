import { useState } from 'react';
import type { Selection } from 'react-aria-components';
import type { IconName } from '@parchment/icons';
import { Icon } from '@parchment/icons/react';
import { Button, GridList, GridListHeader, GridListItem, GridListSection } from '../../src/index.js';
import { ParchmentLogo } from '../logo.js';
import { Choice, ControlGroup, Playground, SwitchControl, longWords, pick, useRemembered } from '../playground.js';

const counts = { none: 0, few: 3, many: 12 } as const;
type Count = keyof typeof counts;
const selections = ['none', 'single', 'multiple'] as const;
const layouts = ['stack', 'grid'] as const;
const behaviours = ['toggle', 'replace'] as const;
const texts = ['short', 'long'] as const;
const widths = ['narrow', 'wide'] as const;

const projects: { name: string; detail: string; icon: IconName }[] = [
	{ name: 'Parchment', detail: 'Studio site', icon: 'house' },
	{ name: 'Loupe', detail: 'Icons and components', icon: 'magnifyingglass' },
	{ name: 'Favicon', detail: 'A tool', icon: 'square-grid-3x3' },
	{ name: 'Brand identity', detail: 'Marks and colour', icon: 'pencil-tip' },
	{ name: 'Website', detail: 'Six pages', icon: 'desktopcomputer' },
	{ name: 'Design system', detail: 'Tokens and parts', icon: 'component' },
	{ name: 'Illustration', detail: 'Spot drawings', icon: 'scribble' },
	{ name: 'Annual report', detail: 'Print, 48 pages', icon: 'books-vertical' },
	{ name: 'Wayfinding', detail: 'Signs for a gallery', icon: 'arrow-turn-up-right' },
	{ name: 'Packaging', detail: 'Three boxes', icon: 'square-on-square' },
	{ name: 'Menu cards', detail: 'A café in Leith', icon: 'note-text' },
	{ name: 'Exhibition', detail: 'Wall text and labels', icon: 'frame' },
];

export function GridListPlayground() {
	const [layout, setLayout] = useRemembered('layout', 'stack', layouts);
	const [selectionMode, setSelectionMode] = useRemembered('selectionMode', 'single', selections);
	const [behaviour, setBehaviour] = useRemembered('behaviour', 'toggle', behaviours);
	const [count, setCount] = useRemembered('count', 'few', Object.keys(counts) as Count[]);
	const [text, setText] = useRemembered('text', 'short', texts);
	const [width, setWidth] = useRemembered('width', 'narrow', widths);
	const [hasDetail, setDetail] = useRemembered('hasDetail', true);
	const [hasIcon, setIcon] = useRemembered('hasIcon', true);
	const [hasAction, setAction] = useRemembered('hasAction', false);
	const [hasSections, setSections] = useRemembered('hasSections', false);
	const [hasDisabled, setDisabled] = useRemembered('hasDisabled', false);
	const [isTruncated, setTruncated] = useRemembered('isTruncated', false);
	const [disallowEmpty, setDisallowEmpty] = useRemembered('disallowEmpty', false);
	const [isFocused, setFocused] = useRemembered('isFocused', false);
	const [selected, setSelected] = useState<Selection>(new Set(['item-0']));
	const isGrid = layout === 'grid';
	const items = projects.slice(0, counts[count]).map((project, index) => ({ ...project, id: `item-${index}`, name: text === 'long' && index % 2 === 0 ? `${project.name}: ${longWords.toLowerCase()}` : project.name }));
	const half = Math.ceil(items.length / 2);
	const groups = hasSections ? [{ name: 'This month', items: items.slice(0, half) }, { name: 'Earlier', items: items.slice(half) }].filter((group) => group.items.length > 0) : [];
	const shuffle = () => {
		setLayout(pick(layouts));
		setSelectionMode(pick(selections));
		setBehaviour(Math.random() < 0.7 ? 'toggle' : 'replace');
		setCount(Math.random() < 0.1 ? 'none' : pick(['few', 'many'] as const));
		setText(Math.random() < 0.3 ? 'long' : 'short');
		setWidth(pick(widths));
		setDetail(Math.random() < 0.7);
		setIcon(Math.random() < 0.7);
		setAction(Math.random() < 0.4);
		setSections(Math.random() < 0.3);
		setDisabled(Math.random() < 0.3);
		setTruncated(Math.random() < 0.5);
	};
	const truncate = isTruncated ? 'truncate' : '';
	const item = (project: (typeof items)[number]) => (
		<GridListItem key={project.id} id={project.id} textValue={project.name} data-show-focus={(isFocused && project.id === items[0]?.id) || undefined}>
			{hasIcon &&
				(isGrid ? (
					<span aria-hidden="true" className="flex aspect-square items-center justify-center rounded-md bg-bleed/4 text-muted">
						<Icon name={project.icon} className="size-6" />
					</span>
				) : (
					<Icon name={project.icon} className="shrink-0 text-muted" />
				))}
			<span className="flex min-w-0 flex-1 flex-col">
				<span className={['font-medium', truncate].join(' ')}>{project.name}</span>
				{hasDetail && <span className={['text-label text-muted', truncate].join(' ')}>{project.detail}</span>}
			</span>
			{hasAction && (
				<Button variant="ghost" size="small">
					Open
				</Button>
			)}
		</GridListItem>
	);
	return (
		<Playground
			onRandom={shuffle}
			box="items-start"
			preview={<Choice label="Width" options={widths} value={width} onChange={setWidth} />}
			controls={
				<>
					<ControlGroup label="Content">
						<Choice label="Items" options={Object.keys(counts) as Count[]} value={count} onChange={setCount} />
						<Choice label="Name" options={texts} value={text} onChange={setText} />
						<SwitchControl label="Truncate" value={isTruncated} onChange={setTruncated} />
						<SwitchControl label="Detail" value={hasDetail} onChange={setDetail} />
						<SwitchControl label={isGrid ? 'Preview' : 'Icon'} value={hasIcon} onChange={setIcon} />
						<SwitchControl label="Button" value={hasAction} onChange={setAction} />
						<SwitchControl label="Sections" value={hasSections} onChange={setSections} />
					</ControlGroup>
					<ControlGroup label="Appearance">
						<Choice label="Layout" options={layouts} value={layout} onChange={setLayout} />
					</ControlGroup>
					<ControlGroup label="Behaviour">
						<Choice label="Selection" options={selections} value={selectionMode} onChange={setSelectionMode} />
						{selectionMode !== 'none' && <Choice label="Selection behaviour" options={behaviours} value={behaviour} onChange={setBehaviour} />}
						<SwitchControl label="Keep one chosen" value={disallowEmpty} onChange={setDisallowEmpty} />
					</ControlGroup>
					<ControlGroup label="State">
						<SwitchControl label="Focused" value={isFocused} onChange={setFocused} />
						<SwitchControl label="A disabled item" value={hasDisabled} onChange={setDisabled} />
					</ControlGroup>
				</>
			}
		>
			<GridList
				aria-label="Projects"
				layout={layout}
				selectionMode={selectionMode}
				selectionBehavior={behaviour}
				disallowEmptySelection={disallowEmpty}
				selectedKeys={selected}
				onSelectionChange={setSelected}
				disabledKeys={hasDisabled ? ['item-1'] : undefined}
				renderEmptyState={() => 'No projects yet'}
				className={width === 'narrow' ? (isGrid ? 'w-full max-w-md' : 'w-full max-w-xs') : 'w-full'}
			>
				{hasSections
					? groups.map((group) => (
							<GridListSection key={group.name} id={group.name}>
								<GridListHeader>{group.name}</GridListHeader>
								{group.items.map(item)}
							</GridListSection>
						))
					: items.map(item)}
			</GridList>
		</Playground>
	);
}

const appIcons = [
	{ id: 'favicon-16', name: 'Favicon', size: '16 × 16', preview: 'size-8', mark: 16 },
	{ id: 'favicon-32', name: 'Favicon', size: '32 × 32', preview: 'size-12', mark: 16 },
	{ id: 'apple-touch', name: 'Apple touch icon', size: '180 × 180', preview: 'size-24', mark: 24 },
	{ id: 'android', name: 'Android', size: '512 × 512', preview: 'size-32', mark: 24 },
] as const;

export const MixedSizes = () => (
	<GridList aria-label="Icons" layout="grid" items={appIcons} selectionMode="single" disallowEmptySelection defaultSelectedKeys={['apple-touch']} className="flex w-full flex-wrap items-end">
		{(icon) => (
			<GridListItem textValue={`${icon.name}, ${icon.size}`}>
				<span aria-hidden="true" className={`flex items-center justify-center bg-paper ${icon.preview}`}>
					<ParchmentLogo size={icon.mark} />
				</span>
				<span className="font-mono text-label text-muted">{icon.size}</span>
			</GridListItem>
		)}
	</GridList>
);
