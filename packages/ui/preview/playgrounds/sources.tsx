import { Icon } from '@parchment/icons/react';
import { Message, MessageList, Source, Sources } from '../../src/index.js';
import { Choice, ControlGroup, Playground, SwitchControl, longWords, pick, useRemembered } from '../playground.js';

const counts = ['one', 'three', 'five'] as const;
const sizes = { one: 1, three: 3, five: 5 };
const shows = ['2', '1', '3', 'fit'] as const;
const widths = ['narrow', 'wide'] as const;
const pages = [
	{ href: '/work/form-builder', label: 'Form builder', icon: 'note-text' },
	{ href: '/cv', label: 'CV', icon: 'briefcase' },
	{ href: '/work/add-ons', label: 'Add-ons', icon: 'note-text' },
	{ href: 'https://www.awwwards.com/', label: 'Awwwards', icon: 'globe' },
	{ href: '/about', label: 'About', icon: 'person' },
] as const;

export function SourcesPlayground() {
	const [count, setCount] = useRemembered('count', 'five', counts);
	const [show, setShow] = useRemembered('show', '2', shows);
	const [width, setWidth] = useRemembered('width', 'wide', widths);
	const [hasIcons, setIcons] = useRemembered('hasIcons', false);
	const [isLong, setLong] = useRemembered('isLong', false);
	const list = (
		<Sources maxVisible={show === '2' ? undefined : show === 'fit' ? Number.POSITIVE_INFINITY : Number(show)}>
			{pages.slice(0, sizes[count]).map(({ href, label, icon }, at) => (
				<Source key={href} href={href} icon={hasIcons ? <Icon name={icon} variant="solid" /> : undefined}>
					{isLong && at === 0 ? longWords : label}
				</Source>
			))}
		</Sources>
	);
	return (
		<Playground
			onRandom={() => {
				setCount(pick(counts));
				setShow(pick(shows));
				setWidth(pick(widths));
			}}
			box="flex-col items-start"
			controls={
				<>
					<ControlGroup label="Content">
						<Choice label="Sources" options={counts} value={count} onChange={setCount} />
						<SwitchControl label="Icons" value={hasIcons} onChange={setIcons} />
						<SwitchControl label="Long name" value={isLong} onChange={setLong} />
					</ControlGroup>
					<ControlGroup label="Layout">
						<Choice label="Show" options={shows} value={show} onChange={setShow} />
						<Choice label="Width" options={widths} value={width} onChange={setWidth} />
					</ControlGroup>
				</>
			}
		>
			<MessageList aria-label="Conversation" className={`w-full ${width === 'narrow' ? 'max-w-64' : 'max-w-md'}`}>
				<Message from="assistant">
					<p>Steve led the form builder from research to launch, and built its design system as he went.</p>
					{list}
				</Message>
			</MessageList>
		</Playground>
	);
}
