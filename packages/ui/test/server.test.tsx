// Each component as a server renders it, before React hydrates the page. Its states are in its CSS, hung on the data
// attributes React Aria sets, so its classes are the same in every state and the server's HTML carries all of them.
// A class a state sets in JavaScript would be baked into that HTML in the state the server saw, as an outline-0 that
// hides the focus ring was. Where a state has a pseudo-class of the browser's own, such as :hover, the HTML styles it
// by that too, so it shows before React Aria hydrates
import { act, render } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import type { ReactElement } from 'react';
import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { CalendarDate } from '@internationalized/date';
import {
	Activity,
	Alert,
	Aside,
	Avatar,
	Breadcrumb,
	Breadcrumbs,
	Button,
	Calendar,
	Card,
	Cell,
	Checkbox,
	CheckboxGroup,
	Code,
	Chip,
	ChipGroup,
	ColorArea,
	ColorField,
	ColorPicker,
	ColorSlider,
	ColorSwatchPicker,
	ColorSwatchPickerItem,
	Column,
	ComboBox,
	Composer,
	DateField,
	DatePicker,
	DateRangePicker,
	Disclosure,
	DisclosureGroup,
	DisclosureHeader,
	DisclosurePanel,
	DropZone,
	EmptyState,
	FileTrigger,
	GridList,
	GridListItem,
	Header,
	Keyboard,
	Link,
	ListBox,
	ListBoxItem,
	ListBoxSection,
	List,
	ListItem,
	Message,
	MessageList,
	Meter,
	MenuItem,
	NavigationTree,
	NavigationTreeHeader,
	NavigationTreeItem,
	NavigationTreeItemContent,
	NavigationTreeSection,
	NumberField,
	ProgressBar,
	ProgressCircle,
	Prose,
	Quote,
	Radio,
	RadioGroup,
	RangeCalendar,
	Row,
	RowActions,
	SearchField,
	Select,
	Separator,
	Source,
	Sources,
	Slider,
	Switch,
	SwitchGroup,
	Status,
	Swatch,
	Tab,
	Table,
	TableBody,
	TableHeader,
	TabList,
	TabPanel,
	Tabs,
	Tag,
	TagGroup,
	TextField,
	TimeField,
	ToggleButton,
	ToggleButtonGroup,
	Toolbar,
} from '../src/index.js';

const icon = <svg aria-hidden="true" viewBox="0 0 16 16" />;
const day = new CalendarDate(2026, 3, 14);

const cases: Record<string, ReactElement> = {
	Button: (
		<>
			{(['primary', 'secondary', 'quiet', 'danger', 'outline', 'ghost'] as const).map((variant) => (
				<Button key={variant} variant={variant}>
					Save
				</Button>
			))}
			<Button variant="secondary" isDisabled>
				Save
			</Button>
			<Button variant="primary" isPending>
				Save
			</Button>
			<Button variant="ghost" shape="full" size="small" aria-label="Close">
				{icon}
			</Button>
		</>
	),
	Chip: (
		<ChipGroup aria-label="Start with">
			<Chip>A new website</Chip>
			<Chip size="small" isDisabled>
				A logo
			</Chip>
		</ChipGroup>
	),
	Link: (
		<p>
			<Link href="#identity">Brand identity</Link> <Link href="#website" aria-current="page">
				Website
			</Link> <Link href="#print" isDisabled>
				Print
			</Link>
		</p>
	),
	ToggleButtonGroup: (
		<>
			<ToggleButtonGroup aria-label="View" defaultSelectedKeys={['week']}>
				<ToggleButton id="day">Day</ToggleButton>
				<ToggleButton id="week">Week</ToggleButton>
				<ToggleButton id="month" isDisabled>
					Month
				</ToggleButton>
			</ToggleButtonGroup>
			<ToggleButtonGroup aria-label="Style" selectionMode="multiple" defaultSelectedKeys={['bold']}>
				<ToggleButton id="bold">Bold</ToggleButton>
				<ToggleButton id="italic">Italic</ToggleButton>
			</ToggleButtonGroup>
			<ToggleButtonGroup aria-label="Size" isDisabled defaultSelectedKeys={['s']}>
				<ToggleButton id="s">S</ToggleButton>
				<ToggleButton id="m">M</ToggleButton>
			</ToggleButtonGroup>
			<ToggleButton>Grid</ToggleButton>
		</>
	),
	Toolbar: (
		<Toolbar aria-label="Tools" orientation="vertical">
			<Button variant="ghost" aria-label="Undo">
				{icon}
			</Button>
		</Toolbar>
	),
	Checkbox: (
		<CheckboxGroup label="Services" defaultValue={['identity']}>
			<Checkbox value="identity">Brand identity</Checkbox>
			<Checkbox value="website" isIndeterminate>
				Website
			</Checkbox>
			<Checkbox value="print" isDisabled>
				Print
			</Checkbox>
			<Checkbox value="type" isInvalid>
				Type
			</Checkbox>
		</CheckboxGroup>
	),
	RadioGroup: (
		<RadioGroup label="Budget" defaultValue="small" isInvalid>
			<Radio value="small">Under £5k</Radio>
			<Radio value="large">Over £5k</Radio>
			<Radio value="none" isDisabled>
				None
			</Radio>
		</RadioGroup>
	),
	Switch: (
		<>
			<Switch defaultSelected>Autosave</Switch>
			<Switch shape="full" isDisabled>
				Sync
			</Switch>
			<SwitchGroup label="Email">
				<Switch description="Once a week">Digest</Switch>
			</SwitchGroup>
		</>
	),
	TextField: (
		<>
			<TextField label="Name" defaultValue="Ada" />
			<TextField label="Width" variant="filled" size="small" start={icon} isInvalid />
			<TextField label="Notes" isMultiline isDisabled />
			<TextField label="Set" isReadOnly defaultValue="Fixed" />
		</>
	),
	Select: (
		<>
			<Select label="Service" placeholder="Choose one">
				<ListBoxItem id="identity">Brand identity</ListBoxItem>
			</Select>
			<Select label="Size" variant="filled" size="small" isInvalid isDisabled defaultSelectedKey="s" start={icon}>
				<ListBoxItem id="s">Small</ListBoxItem>
			</Select>
		</>
	),
	ComboBox: (
		<ComboBox label="Typeface" isInvalid>
			<ListBoxItem id="elza">Elza</ListBoxItem>
		</ComboBox>
	),
	SearchField: (
		<>
			<SearchField label="Search" />
			<SearchField label="Search" defaultValue="Leeks" isDisabled />
		</>
	),
	NumberField: (
		<>
			<NumberField label="Columns" defaultValue={3} />
			<NumberField aria-label="Gap" variant="filled" size="small" start={icon} isInvalid defaultValue={2} />
		</>
	),
	Dates: (
		<>
			<DateField label="Date" />
			<TimeField label="Time" isInvalid />
			<DatePicker label="Due" defaultValue={day} />
			<DateRangePicker label="Stay" isDisabled defaultValue={{ start: day, end: day.add({ days: 2 }) }} />
		</>
	),
	ColorField: (
		<>
			<ColorField label="Colour" defaultValue="#ff8800" />
			<ColorField label="Red" channel="red" colorSpace="rgb" defaultValue="#ff8800" isInvalid />
		</>
	),
	Composer: <Composer aria-label="Your message" placeholder="Tell me" submitIcon={icon} onSubmit={() => {}} />,
	ListBox: (
		<ListBox aria-label="Fruit" selectionMode="multiple" defaultSelectedKeys={['banana']}>
			<ListBoxSection>
				<Header>Some</Header>
				<ListBoxItem id="apple">Apple</ListBoxItem>
				<ListBoxItem id="banana">Banana</ListBoxItem>
			</ListBoxSection>
			<ListBoxItem id="cherry" isDisabled>
				Cherry
			</ListBoxItem>
		</ListBox>
	),
	Tabs: (
		<Tabs orientation="vertical">
			<TabList aria-label="Settings">
				<Tab id="profile">Profile</Tab>
				<Tab id="billing">Billing</Tab>
				<Tab id="team" isDisabled>
					Team
				</Tab>
			</TabList>
			<TabPanel id="profile">Your name</TabPanel>
			<TabPanel id="billing">Your plan</TabPanel>
			<TabPanel id="team">Your team</TabPanel>
		</Tabs>
	),
	Disclosure: (
		<DisclosureGroup>
			<Disclosure id="a" defaultExpanded>
				<DisclosureHeader>What's included?</DisclosureHeader>
				<DisclosurePanel>Everything</DisclosurePanel>
			</Disclosure>
			<Disclosure id="b" size="small" isDisabled>
				<DisclosureHeader indicator="triangle">How long?</DisclosureHeader>
				<DisclosurePanel>Six weeks</DisclosurePanel>
			</Disclosure>
		</DisclosureGroup>
	),
	Breadcrumbs: (
		<Breadcrumbs>
			<Breadcrumb href="#home">Home</Breadcrumb>
			<Breadcrumb>Work</Breadcrumb>
			<Breadcrumb href="#case">A case study</Breadcrumb>
		</Breadcrumbs>
	),
	NavigationTree: (
		<NavigationTree aria-label="Pages" selectedRoute="#b" defaultExpandedKeys={['a']}>
			<NavigationTreeSection id="s">
				<NavigationTreeHeader>Work</NavigationTreeHeader>
				<NavigationTreeItem id="a" href="#a" textValue="Folder">
					<NavigationTreeItemContent>Folder</NavigationTreeItemContent>
					<NavigationTreeItem id="b" href="#b" textValue="Page">
						<NavigationTreeItemContent>Page</NavigationTreeItemContent>
					</NavigationTreeItem>
				</NavigationTreeItem>
				<NavigationTreeItem id="c" href="#c" textValue="Closed">
					<NavigationTreeItemContent>Closed</NavigationTreeItemContent>
					<NavigationTreeItem id="d" href="#d" textValue="Inside">
						<NavigationTreeItemContent>Inside</NavigationTreeItemContent>
					</NavigationTreeItem>
				</NavigationTreeItem>
			</NavigationTreeSection>
		</NavigationTree>
	),
	Slider: (
		<>
			<Slider label="Volume" defaultValue={40} />
			<Slider label="Range" orientation="vertical" defaultValue={[20, 60]} thumbLabels={['Minimum', 'Maximum']} isDisabled />
		</>
	),
	Colours: (
		<>
			<ColorArea defaultValue="hsb(200, 50%, 50%)" xChannel="saturation" yChannel="brightness" />
			<ColorSlider channel="hue" defaultValue="hsl(200, 50%, 50%)" />
			<ColorSlider channel="alpha" defaultValue="hsl(200, 50%, 50%)" isDisabled />
			<ColorSwatchPicker aria-label="Colours" defaultValue="#ff8800">
				<ColorSwatchPickerItem color="#ff8800" />
				<ColorSwatchPickerItem color="#0088ff" isDisabled />
			</ColorSwatchPicker>
			<ColorPicker label="Colour" defaultValue="#ff8800" />
		</>
	),
	TagGroup: (
		<TagGroup label="Sizes" selectionMode="multiple" defaultSelectedKeys={['m']} onRemove={() => {}}>
			<Tag id="s">Small</Tag>
			<Tag id="m">Medium</Tag>
			<Tag id="l" isDisabled>
				Large
			</Tag>
		</TagGroup>
	),
	GridList: (
		<>
			<GridList aria-label="Projects" selectionMode="multiple" defaultSelectedKeys={['b']}>
				<GridListItem id="a">Website</GridListItem>
				<GridListItem id="b">Identity</GridListItem>
				<GridListItem id="c" isDisabled>
					Print
				</GridListItem>
			</GridList>
			<GridList aria-label="Tiles" layout="grid" selectionMode="single" defaultSelectedKeys={['a']}>
				<GridListItem id="a">One</GridListItem>
				<GridListItem id="b">Two</GridListItem>
			</GridList>
		</>
	),
	// What has no behaviour of its own, and so works as plain HTML, unhydrated, as the README lists it
	Content: (
		<>
			<Alert tone="warning" title="Payment due">
				Pay by Friday
			</Alert>
			<Aside>Read this first</Aside>
			<Avatar name="Ada Lovelace" />
			<Card title="Pro">For a team</Card>
			<EmptyState title="No invoices yet">Ones you send show here</EmptyState>
			<Keyboard>⌘Z</Keyboard>
			<Link href="#next">Next</Link>
			<List>
				<ListItem description="Monthly">Plan</ListItem>
			</List>
			<MessageList aria-label="Conversation">
				<Message from="user" variant="secondary">
					Hello
				</Message>
				<Message from="assistant">Hi there</Message>
			</MessageList>
			<Meter label="Storage" value={40} />
			<ProgressBar label="Upload" value={60} />
			<ProgressCircle aria-label="Saving" isIndeterminate />
			<Prose>
				<p>Some words</p>
			</Prose>
			<Quote cite="Ada">Words</Quote>
			<Separator />
			<Status tone="success">Paid</Status>
			<Swatch color="#ff8800" />
			<Activity>Read the guide</Activity>
			<Code code="const a = 1" title="a.ts" />
		</>
	),
	// A calendar's day answers to React Aria's data attributes, as everything here does. A range calendar is checked
	// on the server alone, below
	Calendar: <Calendar aria-label="Due" defaultValue={day} isDateUnavailable={(date) => date.day === 20} />,
	DropZone: (
		<>
			<DropZone label="Drop files here">
				<FileTrigger>
					<Button variant="secondary">Choose files</Button>
				</FileTrigger>
			</DropZone>
			<DropZone variant="quiet" aria-label="Drop images" isDisabled>
				<p>Canvas</p>
			</DropZone>
		</>
	),
	Sources: (
		<Sources maxVisible={1}>
			<Source href="/guide">The guide</Source>
			<Source href="https://example.com">Example</Source>
		</Sources>
	),
	Table: (
		<Table aria-label="People" selectionMode="multiple" defaultSelectedKeys={['ada']} sortDescriptor={{ column: 'name', direction: 'ascending' }}>
			<TableHeader>
				<Column id="name" isRowHeader allowsSorting>
					Name
				</Column>
				<Column id="role" allowsSorting>
					Role
				</Column>
				<Column id="actions" width={52}>
					Actions
				</Column>
			</TableHeader>
			<TableBody>
				<Row id="ada">
					<Cell>Ada</Cell>
					<Cell>Engineer</Cell>
					<Cell>
						<RowActions aria-label="Actions for Ada">
							<MenuItem>Edit</MenuItem>
						</RowActions>
					</Cell>
				</Row>
				<Row id="grace">
					<Cell>Grace</Cell>
					<Cell>Admiral</Cell>
					<Cell>
						<RowActions aria-label="Actions for Grace">
							<MenuItem>Edit</MenuItem>
						</RowActions>
					</Cell>
				</Row>
			</TableBody>
		</Table>
	),
};

/** Every element's classes, in the order they sit */
const classesIn = (root: Element) => [root, ...root.querySelectorAll('*')].map((el) => el.getAttribute('class') ?? '');

// A class's variants and its utility, as data-hovered:not-data-pressed:before:from-ink is data-hovered, not-data-pressed
// and before, then from-ink
function parse(token: string) {
	const parts: string[] = [];
	let depth = 0;
	let from = 0;
	for (let at = 0; at < token.length; at++) {
		if ('[('.includes(token[at])) depth++;
		else if ('])'.includes(token[at])) depth--;
		else if (token[at] === ':' && depth === 0) {
			parts.push(token.slice(from, at));
			from = at + 1;
		}
	}
	return { variants: parts.map((variant) => variant.replace(/^((?:group-)?data-)\[([\w-]+)\]/, '$1$2')), utility: token.slice(from) };
}

// Each state a server can't know, by React Aria's data attribute, with the browser's own pseudo-classes for it, and the
// guards that keep a pseudo-class to what React Aria would say, which don't count when the two are matched up. Focus on
// an input inside, as a slider's thumb or a checkbox's label has, shows by has-focus-visible
const twins: [RegExp, (variant: string) => string[]][] = [
	[/^data-hovered$/, () => ['hover']],
	[/^group-data-hovered(\/[\w-]+)$/, (variant) => [variant.replace('group-data-hovered', 'group-hover')]],
	[/^data-focus-visible$/, () => ['focus-visible', 'has-focus-visible']],
	[/^group-data-focus-visible(\/[\w-]+)$/, (variant) => ['group-focus-visible', 'group-has-focus-visible'].map((native) => variant.replace('group-data-focus-visible', native))],
];
const isGuard = (variant: string) => /^(?:group-)?not-|^enabled$|^(?:group-)?data-allows-sorting/.test(variant);
const keyOf = (variants: string[], utility: string, without: string) => [...variants.filter((variant) => variant !== without && !isGuard(variant)), utility].join(':');

// React Aria hovers an item in a collection, such as a row, a tag or an option, only when it can be chosen or acted on,
// which nothing in the HTML says, and moves focus among the items, which aren't in the tab order before it hydrates. So
// an item's states, and what answers to them through its group, are React Aria's alone
const items = '[role=row], [role=option], [role=treeitem], [role=gridcell]';
const isItem = (el: Element, variant: string) => {
	const name = /\/([\w-]+)$/.exec(variant)?.[1];
	const owner = name ? el.parentElement?.closest(`.group\\/${name}`) : el;
	return Boolean(owner?.matches(items));
};

/** The classes on an element that style a state by React Aria's data attribute alone, with no pseudo-class to show it before hydration */
function withoutTwin(el: Element) {
	const tokens = (el.getAttribute('class') ?? '').split(/\s+/).filter(Boolean).map(parse);
	const missing: string[] = [];
	for (const { variants, utility } of tokens) {
		for (const variant of variants) {
			const twin = twins.find(([pattern]) => pattern.test(variant));
			if (!twin || isItem(el, variant)) continue;
			const natives = twin[1](variant);
			// Or one for focus on a particular element inside, as a drop zone's hidden button, such as has-[>span>button:focus-visible]
			if (natives.includes('has-focus-visible')) natives.push(...tokens.flatMap((other) => other.variants.filter((one) => /^has-\[.*:focus-visible.*\]$/.test(one))));
			const key = keyOf(variants, utility, variant);
			if (!tokens.some((other) => natives.some((native) => other.variants.includes(native) && keyOf(other.variants, other.utility, native) === key))) missing.push([...variants, utility].join(':'));
		}
	}
	return missing;
}

// What React Aria can put in a state: what it renders, apart from the hidden inputs a label stands for
const interactive = (root: Element) => [...root.querySelectorAll<HTMLElement>('[data-rac]')].filter((el) => el.getAttribute('role') !== 'presentation');

// What Tab reaches in the server's HTML, and what draws its ring: itself, the box it sits in, such as a field's, or
// what's inside the component React Aria renders round it, such as a checkbox's box inside its label. A list that
// shows focus as a fill on the option React Aria marks has no ring of its own, so it's left out
const tabbable = 'button, a[href], input, textarea, select, [tabindex]';
const lists = '[role=listbox], [role=menu], [role=grid], [role=treegrid]';
const focusable = (root: Element) => [...root.querySelectorAll<HTMLElement>(tabbable)].filter((el) => !el.matches('[disabled], [hidden], [type=hidden], [tabindex="-1"]') && !el.matches(lists));
const answersToFocus = (classes: string) => classes.split(/\s+/).some((token) => parse(token).variants.some((variant) => /^(?:group-|peer-|in-)?(?:has-)?focus(?:-visible|-within)?(?:\/[\w-]+)?$/.test(variant)));
function ringOf(el: HTMLElement) {
	const around: Element[] = [];
	for (let node: Element | null = el; node && around.length < 4; node = node.parentElement) around.push(node);
	const component = el.parentElement?.closest('[data-rac]') ?? el;
	return [...around, ...component.querySelectorAll('*')].some((one) => answersToFocus(one.getAttribute('class') ?? ''));
}

// A range calendar works out where its band runs and rounds from the range as it's chosen, which moves with the pointer
// while it's being chosen, so those are variants, and only its server's HTML is checked
const onTheServer: Record<string, ReactElement> = {
	// A working activity's ray starts once it's in the browser, where it can tell whether motion's reduced, so its server's
	// HTML is the plain text React hydrates over, and only that is checked
	WorkingActivity: <Activity state="working">Drawing the view</Activity>,
	RangeCalendar: <RangeCalendar aria-label="Stay" defaultValue={{ start: day, end: day.add({ days: 3 }) }} visibleDuration={{ months: 2 }} />,
};

// Each state the server can't know has a pseudo-class of the browser's own beside it, and what Tab reaches can ring
function showsStatesUnhydrated(element: ReactElement) {
	const server = document.createElement('div');
	server.innerHTML = renderToString(element);
	expect([server, ...server.querySelectorAll('*')].flatMap((el) => withoutTwin(el))).toEqual([]);
	expect(focusable(server).filter((el) => !ringOf(el)).map((el) => el.outerHTML.slice(0, 200))).toEqual([]);
}

describe('On the server', () => {
	for (const [name, element] of Object.entries(cases)) {
		it(`${name} has the classes it has in every state`, async () => {
			const server = document.createElement('div');
			server.innerHTML = renderToString(element);
			const { container } = render(element);
			// The same classes as the client draws before anything happens
			expect(new Set(classesIn(server))).toEqual(new Set(classesIn(container)));
			const before = new Map([container, ...container.querySelectorAll('*')].map((el) => [el, el.getAttribute('class')]));
			const changed = (what: string) =>
				[...before]
					.filter(([el, classes]) => el.isConnected && el.getAttribute('class') !== classes)
					.map(([el, classes]) => `${what}: <${el.tagName.toLowerCase()}> went from "${classes}" to "${el.getAttribute('class')}"`);
			const user = userEvent.setup();
			const problems: string[] = [];
			for (const el of interactive(container)) {
				// What an earlier press took away, such as the panel of a tab no longer chosen, is gone
				if (!el.isConnected) continue;
				const label = `${el.tagName.toLowerCase()} ${el.textContent?.trim() || el.getAttribute('aria-label') || ''}`.trim();
				await user.hover(el);
				problems.push(...changed(`hovering ${label}`));
				// jsdom lays nothing out, so a press on a slider's or a colour's track would land nowhere along it
				if (!el.querySelector('input[type=range]') && !el.closest('[role=group]')?.querySelector('input[type=range]')) {
					await user.pointer({ keys: '[MouseLeft>]', target: el });
					problems.push(...changed(`pressing ${label}`));
					// Off it before letting go, so the press is cancelled rather than acted on
					await user.pointer([{ target: document.body }, { keys: '[/MouseLeft]' }]);
				}
				await user.unhover(el);
			}
			for (let tab = 0; tab < interactive(container).length; tab++) {
				await user.tab();
				problems.push(...changed(`focusing ${document.activeElement?.textContent?.trim() ?? ''} from the keyboard`));
			}
			// Choosing, as a toggle is chosen, is a state too. A calendar's arrows show other days, rather than a state of these
			for (const el of interactive(container).filter((one) => one.tagName === 'BUTTON' && !one.hasAttribute('disabled') && !one.matches('[slot=previous], [slot=next]'))) {
				if (!el.isConnected) continue;
				await act(() => el.click());
				problems.push(...changed(`pressing ${el.textContent?.trim()}`));
			}
			expect(problems).toEqual([]);
			// A calendar has a few dozen days to put through their states
		}, 60_000);

		it(`${name} shows hover and keyboard focus before React hydrates`, () => showsStatesUnhydrated(element));
	}
	for (const [name, element] of Object.entries(onTheServer)) {
		it(`${name} shows hover and keyboard focus before React hydrates`, () => showsStatesUnhydrated(element));
	}
});
