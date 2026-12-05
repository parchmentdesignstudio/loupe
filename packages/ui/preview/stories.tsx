import type { ReactNode } from 'react';
import { Icon } from '@parchment/icons/react';
import { EmptyState, Link } from '../src/index.js';
import { lazily } from './lazily.js';
import { screens } from './screens/index.js';
import { skillIndex } from './skills.js';

// What each page is and the names of its stories, which the navigation, search and the contents need on every page.
// What the stories draw is in a module for the page, fetched when it's shown, so a page loads only what it draws
const modules = {
	typography: lazily(() => import('./typography.js')),
	colour: lazily(() => import('./colour.js')),
	brand: lazily(() => import('./brand.js')),
	icons: lazily(() => import('./icons.js')),
	// PROTOTYPE: icon motion
	iconMotion: lazily(() => import('./proto/icon-motion.js')),
	mediaCard: lazily(() => import('./blocks/card.js')),
	chat: lazily(() => import('./blocks/chat.js')),
	activity: lazily(() => import('./playgrounds/activity.js')),
	activityGroup: lazily(() => import('./playgrounds/activity-group.js')),
	alert: lazily(() => import('./playgrounds/alert.js')),
	approval: lazily(() => import('./playgrounds/approval.js')),
	aside: lazily(() => import('./playgrounds/aside.js')),
	avatar: lazily(() => import('./playgrounds/avatar.js')),
	breadcrumbs: lazily(() => import('./playgrounds/breadcrumbs.js')),
	button: lazily(() => import('./playgrounds/button.js')),
	calendar: lazily(() => import('./playgrounds/calendar.js')),
	card: lazily(() => import('./playgrounds/card.js')),
	checkbox: lazily(() => import('./playgrounds/checkbox.js')),
	chip: lazily(() => import('./playgrounds/chip.js')),
	code: lazily(() => import('./playgrounds/code.js')),
	colorArea: lazily(() => import('./playgrounds/color-area.js')),
	colorField: lazily(() => import('./playgrounds/color-field.js')),
	colorPicker: lazily(() => import('./playgrounds/color-picker.js')),
	colorSlider: lazily(() => import('./playgrounds/color-slider.js')),
	colorSwatchPicker: lazily(() => import('./playgrounds/color-swatch-picker.js')),
	comboBox: lazily(() => import('./playgrounds/combo-box.js')),
	composer: lazily(() => import('./playgrounds/composer.js')),
	dateField: lazily(() => import('./playgrounds/date-field.js')),
	datePicker: lazily(() => import('./playgrounds/date-picker.js')),
	dialog: lazily(() => import('./playgrounds/dialog.js')),
	disclosure: lazily(() => import('./playgrounds/disclosure.js')),
	drawer: lazily(() => import('./playgrounds/drawer.js')),
	dropZone: lazily(() => import('./playgrounds/drop-zone.js')),
	emptyState: lazily(() => import('./playgrounds/empty-state.js')),
	fileBadge: lazily(() => import('./playgrounds/file-badge.js')),
	fileTrigger: lazily(() => import('./playgrounds/file-trigger.js')),
	gridList: lazily(() => import('./playgrounds/grid-list.js')),
	keyboard: lazily(() => import('./playgrounds/keyboard.js')),
	link: lazily(() => import('./playgrounds/link.js')),
	list: lazily(() => import('./playgrounds/list.js')),
	menu: lazily(() => import('./playgrounds/menu.js')),
	message: lazily(() => import('./playgrounds/message.js')),
	navigation: lazily(() => import('./playgrounds/navigation.js')),
	navigationTree: lazily(() => import('./playgrounds/navigation-tree.js')),
	numberField: lazily(() => import('./playgrounds/number-field.js')),
	popover: lazily(() => import('./playgrounds/popover.js')),
	previewTrigger: lazily(() => import('./playgrounds/preview-trigger.js')),
	progressBar: lazily(() => import('./playgrounds/progress-bar.js')),
	quote: lazily(() => import('./playgrounds/quote.js')),
	radioGroup: lazily(() => import('./playgrounds/radio-group.js')),
	reasoning: lazily(() => import('./playgrounds/reasoning.js')),
	scribble: lazily(() => import('./playgrounds/scribble.js')),
	searchField: lazily(() => import('./playgrounds/search-field.js')),
	select: lazily(() => import('./playgrounds/select.js')),
	slider: lazily(() => import('./playgrounds/slider.js')),
	sources: lazily(() => import('./playgrounds/sources.js')),
	status: lazily(() => import('./playgrounds/status.js')),
	suggestions: lazily(() => import('./playgrounds/suggestions.js')),
	swatch: lazily(() => import('./playgrounds/swatch.js')),
	switch: lazily(() => import('./playgrounds/switch.js')),
	table: lazily(() => import('./playgrounds/table.js')),
	tabs: lazily(() => import('./playgrounds/tabs.js')),
	tagGroup: lazily(() => import('./playgrounds/tag-group.js')),
	stream: lazily(() => import('./playgrounds/stream.js')),
	textEffect: lazily(() => import('./playgrounds/text-effect.js')),
	textField: lazily(() => import('./playgrounds/text-field.js')),
	toast: lazily(() => import('./playgrounds/toast.js')),
	toggleButtonGroup: lazily(() => import('./playgrounds/toggle-button-group.js')),
	toolbar: lazily(() => import('./playgrounds/toolbar.js')),
	tooltip: lazily(() => import('./playgrounds/tooltip.js')),
};

export interface Story {
	name: string;
	/** What it draws. One drawn from its page's module can fetch it ahead with `preload`, before the page is shown */
	render: (() => ReactNode) & { preload?: () => Promise<unknown> };
	/** Classes for the box it sits in, such as the layer a colour is for */
	box?: string;
	/** A ground of its own, such as the layer a colour is for. It's drawn as a padded, rounded area in place of the line above */
	ground?: string;
}

export interface Entry {
	/** The page’s name in its address, as text-field in /ui/text-field */
	id: string;
	name: string;
	description: ReactNode;
	/** A line short enough for a card, where the description's first sentence runs longer than two lines */
	summary?: string;
	/** What a component page imports. A foundation, such as colour, has none, and says how a site uses it in `usage` */
	exports?: string[];
	usage?: string;
	stories: Story[];
	/** For an area of loupe with nothing in it yet, shown in place of the stories */
	empty?: () => ReactNode;
}

export interface Group {
	name: string;
	components: Entry[];
}

/** A group's place on the components page, as #actions */
export const categoryId = (name: string) => name.toLowerCase().replace(/\s+/g, '-');

const groups: Group[] = [
	{
		name: 'Tokens',
		components: [
			{
				id: 'colour',
				name: 'Colour',
				description:
					'The palette, named by hue and lightness, so the further apart two numbers, the stronger the contrast. Components use roles made from Parchment’s own, and the hues and greys are there for designs to draw on. On the layer each grey is for, 56 and darker pass 4.5:1 for text, and 66 and darker 3:1 for a control’s edge',
				usage: 'var(--color-teal-48)',
				stories: [
					{ name: 'Parchment’s own', render: modules.colour('Brand') },
					{ name: 'Nine hues, each light, mid and dark', render: modules.colour('Hues') },
					{ name: 'Sand, for the cream ground', render: modules.colour('Greys', { name: 'sand' }), ground: 'scheme-light bg-ground text-ink' },
					{ name: 'Grey, for white', render: modules.colour('Greys', { name: 'grey' }), ground: 'scheme-light bg-white text-ink outline-1 -outline-offset-1 outline-bleed/8 [--bleed:var(--panel-bleed)]' },
					{ name: 'Worked out for the roles', render: modules.colour('Derived') },
				],
			},
			{
				id: 'text-effect',
				name: 'Text effect',
				description: 'Text that changes with an effect. Ray crosses it as a band of light split into colours, wiping what it said for what it says now, and loops while something is being worked on. With reduced motion, the text just changes',
				exports: ['TextEffect'],
				stories: [
					{ name: 'Build one', render: modules.textEffect('TextEffectPlayground') },
					{ name: 'While it thinks', render: modules.textEffect('Thinking') },
				],
			},
			{
				id: 'typography',
				name: 'Typography',
				description: 'Two families and four sizes. Elza Round for everything, in normal and medium with bold titles, and Auger Mono for code. Controls sit on a 20px line, and on a touch screen their text grows to 16px so a field doesn’t zoom',
				usage: 'text-body font-medium',
				stories: [
					{ name: 'The sizes, largest first', render: modules.typography('Scale') },
					{ name: 'Two families', render: modules.typography('Families') },
					{ name: 'Weights, as Elza Round is variable', render: modules.typography('Weights') },
					{ name: 'Figures that line up', render: modules.typography('Figures') },
					{ name: 'Together', render: modules.typography('Together'), box: 'justify-center' },
					{ name: 'A post, at length', render: modules.typography('Article'), box: 'justify-center' },
				],
			},
		],
	},
	{
		name: 'Actions',
		components: [
			{
				id: 'button',
				name: 'Button',
				description: 'Any action, as primary in marigold, secondary in white, quiet in slate, outline or ghost, with an icon at either end or just an icon, and rounded corners or full ones for a pill or a circle',
				summary: 'Any action, in marigold, white or slate, outline or ghost, with or without an icon',
				exports: ['Button'],
				stories: [
					{ name: 'Build one', render: modules.button('ButtonPlayground') },
				],
			},
			{
				id: 'chip',
				name: 'Chip',
				description: 'Suggestions to tap',
				exports: ['Chip', 'ChipGroup'],
				stories: [
					{ name: 'Build one', render: modules.chip('ChipPlayground') },
				],
			},
			{
				id: 'toolbar',
				name: 'Toolbar',
				description: 'Controls in a row, such as an editor’s tools. It’s one Tab stop, with the arrow keys between its controls, and a Separator stands upright in it',
				exports: ['Toolbar', 'Separator'],
				stories: [
					{ name: 'Build one', render: modules.toolbar('ToolbarPlayground') },
					{ name: 'Tools, history and zoom', render: modules.toolbar('Editing') },
				],
			},
			{
				id: 'keyboard',
				name: 'Keyboard',
				description: 'A keyboard shortcut, in a sentence, a tooltip or at the end of a menu item',
				exports: ['Keyboard'],
				stories: [
					{ name: 'Build one', render: modules.keyboard('KeyboardPlayground') },
				],
			},
			{
				id: 'code',
				name: 'Code',
				description: 'A block of code, highlighted by Shiki in Loupe’s theme, with a title and Copy. Its colours are tokens, so a site can restyle it, and iamsteve’s and mcknny’s come with it',
				exports: ['Code'],
				stories: [
					{ name: 'Build one', render: modules.code('CodePlayground') },
				],
			},
			{
				id: 'prose',
				name: 'Prose',
				description: 'Writing at length as plain HTML, such as a post from Markdown or a CMS, set in Loupe’s type with no classes inside. Every line height and space in it is a multiple of 4px, so each block starts and ends on Loupe’s grid. A site without React, such as one in Astro, puts the prose class from tokens.css on what holds it',
				exports: ['Prose'],
				stories: [
					{ name: 'Every element of prose', render: modules.typography('Writing'), box: 'justify-center' },
					{ name: 'On the 4px grid', render: modules.typography('Writing', { showRhythm: true }), box: 'justify-center' },
				],
			},
			{
				id: 'quote',
				name: 'Quote',
				description: 'Someone else’s words, set apart in Livory’s italic with who said it under them, as a figure. Its rules are prose’s blockquote’s, so a quote looks the same written either way. A testimonial sets them from the start edge, with the person’s photo beside their name',
				summary: 'Someone else’s words, as a pull quote or a testimonial',
				exports: ['Quote'],
				stories: [
					{ name: 'Build one', render: modules.quote('QuotePlayground') },
					{ name: 'A pull quote in prose', render: modules.quote('QuoteInProse'), box: 'justify-center' },
					{ name: 'Testimonials side by side', render: modules.quote('Testimonials'), box: 'items-start' },
				],
			},
			{
				id: 'aside',
				name: 'Aside',
				description: 'The writer’s own voice beside the main text. A signpost says what’s coming or what the reader needs first, behind the accent’s rule, and an afterthought is a tangent in muted italic, to read or skip. In prose the rule hangs in the margin, so the text lines up with the paragraphs',
				summary: 'The writer’s signpost or afterthought beside the main text',
				exports: ['Aside'],
				stories: [
					{ name: 'Build one', render: modules.aside('AsidePlayground') },
					{ name: 'A signpost and an afterthought in a post', render: modules.aside('AsidesInProse'), box: 'justify-center' },
				],
			},
		],
	},
	{
		name: 'Fields',
		components: [
			{
				id: 'text-field',
				name: 'Text field',
				description: (
					<>
						Text, or several lines with <code className="font-mono text-label">isMultiline</code>
					</>
				),
				exports: ['TextField'],
				stories: [
					{ name: 'Build one', render: modules.textField('TextFieldPlayground') },
					{ name: 'In a row', render: modules.textField('FieldsInARow') },
					{ name: 'With an icon', render: modules.textField('FieldsWithIcons') },
				],
			},
			{
				id: 'number-field',
				name: 'Number field',
				description: 'A number, typed or stepped with the arrow keys and its buttons',
				exports: ['NumberField'],
				stories: [
					{ name: 'Build one', render: modules.numberField('NumberFieldPlayground') },
				],
			},
			{
				id: 'search-field',
				name: 'Search field',
				description: 'Searching, with a button that clears what’s typed. Escape clears it too',
				exports: ['SearchField'],
				stories: [
					{ name: 'Build one', render: modules.searchField('SearchFieldPlayground') },
					{ name: 'Filtering a list', render: modules.searchField('FindingTypefaces') },
				],
			},
			{
				id: 'slider',
				name: 'Slider',
				description: 'A number between two limits, dragged or moved with the arrow keys. Two values make a range',
				exports: ['Slider'],
				stories: [
					{ name: 'Build one', render: modules.slider('SliderPlayground') },
				],
			},
			{
				id: 'composer',
				name: 'Composer',
				description: 'A message field with its send button',
				exports: ['Composer'],
				stories: [
					{ name: 'Build one', render: modules.composer('ComposerPlayground') },
					{ name: 'Sending', render: modules.composer('Sending') },
				],
			},
			{
				id: 'file-badge',
				name: 'File badge',
				description: 'A file’s extension as a small coloured badge, such as PDF or CSV, to start a chip for a file with. It works for any extension, and the colour backs up the letters, which say it all',
				summary: 'A file’s extension as a small coloured badge',
				exports: ['FileBadge'],
				stories: [
					{ name: 'Every kind', render: modules.fileBadge('EveryFileKind') },
					{ name: 'In a conversation', render: modules.fileBadge('FilesInConversation') },
				],
			},
			{
				id: 'message',
				name: 'Message',
				description: 'One message in a conversation. A person’s sits in a tinted bubble at the end of the row, and a reply is plain text across it. In a MessageList, a screen reader reads each out as it arrives',
				exports: ['Message', 'MessageList'],
				stories: [{ name: 'Build one', render: modules.message('MessagePlayground') }],
			},
			{
				id: 'stream',
				name: 'Stream',
				description: 'Text that streams in, such as a reply from a model, shown at a steady pace however unevenly it arrives. Only whole words show, each fading in where it’ll stay, so nothing already shown moves. With reduced motion, it keeps up with what’s arrived',
				exports: ['Stream'],
				stories: [{ name: 'Build one', render: modules.stream('StreamPlayground') }],
			},
			{
				id: 'activity',
				name: 'Activity',
				description: 'One thing an assistant did on the way to a reply, such as a tool it called, as a line. A pen writes beside it while it’s under way, then a tick, or a cross when it failed or was stopped',
				exports: ['Activity'],
				stories: [
					{ name: 'Build one', render: modules.activity('ActivityPlayground') },
					{ name: 'Steps', render: modules.activity('Steps') },
				],
			},
			{
				id: 'activity-group',
				name: 'Activity group',
				description: 'A run of Activity lines, all in view while they’re under way, that fold into one line saying what came of them once they’re done',
				exports: ['ActivityGroup'],
				stories: [
					{ name: 'Build one', render: modules.activityGroup('ActivityGroupPlayground') },
					{ name: 'Folding', render: modules.activityGroup('Folding') },
				],
			},
			{
				id: 'reasoning',
				name: 'Reasoning',
				description: 'What a model thought before it answered, shut under a small heading that opens it, and quieter than the reply. Its line is marked as an activity’s is, with a pen that writes while it thinks',
				exports: ['Reasoning'],
				stories: [{ name: 'Build one', render: modules.reasoning('ReasoningPlayground') }],
			},
			{
				id: 'approval',
				name: 'Approval',
				description: 'A question an assistant asks before it does something that can’t be taken back, with a button for yes and one for no. Once answered it’s a line saying how it ended',
				exports: ['Approval'],
				stories: [
					{ name: 'Build one', render: modules.approval('ApprovalPlayground') },
					{ name: 'Answering', render: modules.approval('Answering') },
					{ name: 'With details', render: modules.approval('WithDetails') },
				],
			},
			{
				id: 'sources',
				name: 'Sources',
				description: 'The pages and sites a reply drew on, as a row of small links under it, so a reader can check them. It shows as many as fit on one line, and a chip shows the rest',
				exports: ['Sources', 'Source'],
				stories: [{ name: 'Build one', render: modules.sources('SourcesPlayground') }],
			},
			{
				id: 'suggestions',
				name: 'Suggestions',
				description: 'Questions to press: raised starters for what to ask first, or plain follow-ups hung off a reply by an arrow. Each fades in after the last, and a ray crosses a question as it changes',
				exports: ['Suggestions', 'Suggestion'],
				stories: [{ name: 'Build one', render: modules.suggestions('SuggestionsPlayground') }],
			},
		],
	},
	{
		name: 'Choices',
		components: [
			{
				id: 'checkbox',
				name: 'Checkbox',
				description: 'Ticking any number of options',
				exports: ['Checkbox', 'CheckboxGroup'],
				stories: [
					{ name: 'Build one', render: modules.checkbox('CheckboxPlayground') },
				],
			},
			{
				id: 'radio-group',
				name: 'Radio group',
				description: 'Choosing one option',
				exports: ['RadioGroup', 'Radio'],
				stories: [
					{ name: 'Build one', render: modules.radioGroup('RadioGroupPlayground') },
				],
			},
			{
				id: 'switch',
				name: 'Switch',
				description: 'A setting that takes effect straight away, with rounded corners or full ones for a pill. With on/off labels turned on, or where the system asks for more contrast, a | and an O say its state too',
				summary: 'A setting that takes effect straight away',
				exports: ['Switch', 'SwitchGroup'],
				stories: [
					{ name: 'Build one', render: modules.switch('SwitchPlayground') },
					{ name: 'A group of settings', render: modules.switch('Notifications') },
					{ name: 'With on/off labels', render: modules.switch('WithOnOffLabels') },
				],
			},
			{
				id: 'toggle-button-group',
				name: 'Toggle button group',
				description: 'A few options side by side, as a segmented control. A fill slides to the one you choose',
				exports: ['ToggleButtonGroup', 'ToggleButton'],
				stories: [
					{ name: 'Build one', render: modules.toggleButtonGroup('ToggleButtonGroupPlayground') },
					{ name: 'Ghost, in a column of tools', render: modules.toggleButtonGroup('ToolColumn') },
				],
			},
		],
	},
	{
		name: 'Pickers',
		components: [
			{
				id: 'select',
				name: 'Select',
				description: 'Choosing one option from a list that opens',
				exports: ['Select', 'ListBoxItem', 'ListBoxSection'],
				stories: [
					{ name: 'Build one', render: modules.select('SelectPlayground') },
				],
			},
			{
				id: 'combo-box',
				name: 'Combo box',
				description: 'Typing to filter a list of options',
				exports: ['ComboBox', 'ListBoxItem'],
				stories: [
					{ name: 'Build one', render: modules.comboBox('ComboBoxPlayground') },
				],
			},
			{
				id: 'date-field',
				name: 'Date field',
				description: 'A date or time typed a part at a time, in the order the reader’s locale writes it',
				exports: ['DateField', 'TimeField'],
				stories: [
					{ name: 'Build one', render: modules.dateField('DateFieldPlayground') },
				],
			},
			{
				id: 'date-picker',
				name: 'Date picker',
				description: 'A date or a range of dates, typed or picked from a calendar that opens below the field',
				summary: 'A date or a range, typed or picked from a calendar below the field',
				exports: ['DatePicker', 'DateRangePicker'],
				stories: [
					{ name: 'Build one', render: modules.datePicker('DatePickerPlayground') },
				],
			},
			{
				id: 'calendar',
				name: 'Calendar',
				description: 'A month of days to pick a date or a range from, on its own or in a date picker',
				exports: ['Calendar', 'RangeCalendar'],
				stories: [
					{ name: 'Build one', render: modules.calendar('CalendarPlayground') },
				],
			},
		],
	},
	{
		name: 'Colour',
		components: [
			{
				id: 'color-picker',
				name: 'Colour picker',
				description: 'A colour, shown as a swatch and its hex, that opens an area, a hue slider and a hex field',
				summary: 'A colour as a swatch and its hex, opening an area, a hue slider and a field',
				exports: ['ColorPicker'],
				stories: [
					{ name: 'Build one', render: modules.colorPicker('ColorPickerPlayground') },
				],
			},
			{
				id: 'color-swatch-picker',
				name: 'Colour swatch picker',
				description: 'A colour picked from a few set ones',
				exports: ['ColorSwatchPicker', 'ColorSwatchPickerItem', 'ColorSwatch'],
				stories: [
					{ name: 'Build one', render: modules.colorSwatchPicker('ColorSwatchPickerPlayground') },
					{ name: 'With none', render: modules.colorSwatchPicker('WithNone') },
					{ name: 'A swatch on its own', render: modules.colorSwatchPicker('SwatchesOnTheirOwn') },
				],
			},
			{
				id: 'color-area',
				name: 'Colour area',
				description: 'Two channels of a colour at once, such as saturation across and brightness up',
				exports: ['ColorArea'],
				stories: [
					{ name: 'Build one', render: modules.colorArea('ColorAreaPlayground') },{ name: 'With a hue slider', render: modules.colorArea('AreaAndHue') }],
			},
			{
				id: 'color-slider',
				name: 'Colour slider',
				description: 'One channel of a colour along a track, such as its hue or opacity',
				exports: ['ColorSlider'],
				stories: [
					{ name: 'Build one', render: modules.colorSlider('ColorSliderPlayground') },
				],
			},
			{
				id: 'color-field',
				name: 'Colour field',
				description: 'A colour pasted or typed in any CSS format, with its opacity beside it',
				exports: ['ColorField', 'parseAnyColor'],
				stories: [
					{ name: 'Build one', render: modules.colorField('ColorFieldPlayground') },
					{ name: 'Paste any colour', render: modules.colorField('PasteAnyColour') },
					{ name: 'Without opacity', render: modules.colorField('WithoutOpacity') },
				],
			},
		],
	},
	{
		name: 'Collections',
		components: [
			{
				id: 'grid-list',
				name: 'Grid list',
				description: 'Items to choose or act on, as rows or as tiles, which can hold buttons of their own',
				exports: ['GridList', 'GridListItem', 'GridListSection', 'GridListHeader'],
				stories: [
					{ name: 'Build one', render: modules.gridList('GridListPlayground') },
					{ name: 'Mixed sizes, in a row that wraps', render: modules.gridList('MixedSizes') },
				],
			},
			{
				id: 'list',
				name: 'List',
				description: 'Things to read, one under another, such as what a plan includes or an account’s details, with a line between them or none. Nothing in it is picked or pressed: that’s a GridList',
				summary: 'Things to read, one under another, with an icon or a value at the end',
				exports: ['List', 'ListItem'],
				stories: [
					{ name: 'Build one', render: modules.list('ListPlayground') },
				],
			},
			{
				id: 'card',
				name: 'Card',
				description: 'A panel for one thing among others like it, such as a plan, a stat or a project. Its buttons sit at its foot, so a row of cards lines them up. A section on its own isn’t a card, and a Table never goes in one',
				summary: 'A panel for one thing among others like it, with its buttons at the foot',
				exports: ['Card'],
				stories: [
					{ name: 'Build one', render: modules.card('CardPlayground') },
					{ name: 'Plans side by side', render: modules.card('PricingCards') },
					{ name: 'Stats in a row', render: modules.card('StatCards') },
					{ name: 'Tune a stat', render: modules.card('StatPlayground') },
				],
			},
			{
				id: 'table',
				name: 'Table',
				description: 'Rows of records under sortable columns, such as customers, invoices or members, with rows to choose, open or act on',
				summary: 'Rows of records under sortable columns, to choose, open or act on',
				exports: ['Table', 'TableHeader', 'Column', 'TableBody', 'Row', 'Cell', 'RowActions', 'TableLoadMoreItem'],
				stories: [
					{ name: 'Build one', render: modules.table('TablePlayground') },
					{ name: 'Empty', render: modules.table('EmptyTable') },
					{ name: 'Loading more as it scrolls', render: modules.table('LoadingMoreTable') },
				],
			},
			{
				id: 'swatch',
				name: 'Swatch',
				description: 'A colour as a square, from any CSS colour or token, such as var(--color-primary), in a line of text, a list or on its own. ColorSwatch is the one for a colour React Aria picks',
				summary: 'A colour as a square, from any CSS colour or token',
				exports: ['Swatch'],
				stories: [
					{ name: 'Four sizes', render: modules.swatch('FourSizes') },
					{ name: 'From tokens, following the theme', render: modules.swatch('FromTokens') },
					{ name: 'In a line of text, and see-through', render: modules.swatch('InText') },
					{ name: 'Empty, before there’s a colour', render: modules.swatch('Empty') },
				],
			},
			{
				id: 'tag-group',
				name: 'Tag group',
				description: 'Short labels to choose from or remove, such as sizes or filters',
				exports: ['TagGroup', 'Tag'],
				stories: [
					{ name: 'Build one', render: modules.tagGroup('TagGroupPlayground') },
				],
			},
			{
				id: 'avatar',
				name: 'Avatar',
				description: 'A person, round, or an organisation or project, square, as a photo or their initials on a tint. A group overlaps them and counts the rest',
				summary: 'A person, organisation or project, as a photo or their initials',
				exports: ['Avatar', 'AvatarGroup'],
				stories: [
					{ name: 'Build one', render: modules.avatar('AvatarPlayground') },
					{ name: 'Beside text, on a 20px line', render: modules.avatar('AvatarsInText') },
				],
			},
			{
				id: 'empty-state',
				name: 'Empty state',
				description: 'Where there’s nothing to show yet: what will be here, and the first step to fill it. Its title isn’t a heading, so it sits in a list or under a page’s own',
				exports: ['EmptyState'],
				stories: [
					{ name: 'Build one', render: modules.emptyState('EmptyStatePlayground') },
				],
			},
		],
	},
	{
		name: 'Files',
		components: [
			{
				id: 'drop-zone',
				name: 'Drop zone',
				description: 'Somewhere to drop files, or paste them, with a file trigger to choose them instead',
				exports: ['DropZone', 'FileTrigger', 'FileList', 'FileListItem', 'isFileDropItem'],
				stories: [
					{ name: 'Build one', render: modules.dropZone('DropZonePlayground') },
					{ name: 'Each state of a file', render: modules.dropZone('FileStates') },
				],
			},
			{
				id: 'file-trigger',
				name: 'File trigger',
				description: 'Opens the file picker from the button inside it',
				exports: ['FileTrigger'],
				stories: [
					{ name: 'Build one', render: modules.fileTrigger('FileTriggerPlayground') },{ name: 'Choosing artwork', render: modules.fileTrigger('ChoosingFiles') }],
			},
		],
	},
	{
		name: 'Status',
		components: [
			{
				id: 'alert',
				name: 'Alert',
				description: 'Something to know about a page or part of it: an alert, tinted in its tone to draw the eye, or a notice, a quieter line in the flow. The colour and icon back up the words, so the words have to say it all. It’s there when the page loads, so it isn’t announced: give one that appears later role="alert" or role="status"',
				summary: 'Something to know, as a tinted alert or a quieter notice',
				exports: ['Alert'],
				stories: [
					{ name: 'Build one', render: modules.alert('AlertPlayground') },
					{ name: 'Every tone', render: modules.alert('EveryTone') },
					{ name: 'Long text, actions and a dismiss button', render: modules.alert('NoticeInForm') },
				],
			},
			{
				id: 'progress-bar',
				name: 'Progress bar',
				description: 'How far along something is, as a bar or a ring, or a spinner when there’s no telling. A meter shows a quantity within limits the same way',
				exports: ['ProgressBar', 'ProgressCircle', 'Meter'],
				stories: [
					{ name: 'Build one', render: modules.progressBar('ProgressBarPlayground') },
					{ name: 'A button while it saves', render: modules.progressBar('Saving') },
					{ name: 'A meter', render: modules.progressBar('StorageMeter') },
				],
			},
			{
				id: 'scribble',
				name: 'Scribble',
				description: 'A pen writing loops, for while something’s on its way, such as an answer. Its colour is the text’s',
				exports: ['Scribble'],
				stories: [
					{ name: 'Waiting for an answer', render: modules.scribble('WaitingForAnAnswer') },
					{ name: 'On its own', render: modules.scribble('OnItsOwn') },
				],
			},
			{
				id: 'status',
				name: 'Status',
				description: 'Where something is up to, such as a lead that’s qualified or an invoice that’s overdue, as a coloured dot and a label. The colour backs up the label, so the label has to say it all',
				summary: 'Where something is up to, as a coloured dot and a label',
				exports: ['Status'],
				stories: [
					{ name: 'Build one', render: modules.status('StatusPlayground') },
				],
			},
		],
	},
	{
		name: 'Overlays',
		components: [
			{
				id: 'dialog',
				name: 'Dialog',
				description: 'A dialog over the page',
				exports: ['DialogTrigger', 'Modal', 'Dialog', 'DialogHeading', 'DialogActions', 'DialogClose'],
				stories: [
					{ name: 'Build one', render: modules.dialog('DialogPlayground') },
				],
			},
			{
				id: 'drawer',
				name: 'Drawer',
				description: 'A panel that slides in from an edge of the screen, and swipes back out',
				exports: ['DrawerTrigger', 'Drawer'],
				stories: [
					{ name: 'Build one', render: modules.drawer('DrawerPlayground') },
				],
			},
			{
				id: 'popover',
				name: 'Popover',
				description: 'A dialog beside what opened it',
				exports: ['DialogTrigger', 'Popover', 'Dialog', 'DialogHeading'],
				stories: [
					{ name: 'Build one', render: modules.popover('PopoverPlayground') },
				],
			},
			{
				id: 'menu',
				name: 'Menu',
				description: 'Actions in a list that opens',
				exports: ['MenuTrigger', 'Menu', 'MenuItem', 'MenuSection', 'MenuSeparator'],
				stories: [
					{ name: 'Build one', render: modules.menu('MenuPlayground') },
				],
			},
			{
				id: 'preview-trigger',
				name: 'Preview trigger',
				description: 'A popover on hover, focus or a long press, for a closer look at what a link points to. Unlike a tooltip, what’s in it can be used',
				summary: 'A popover on hover, focus or a long press, for a closer look at a link',
				exports: ['PreviewTrigger'],
				stories: [
					{ name: 'On a link', render: modules.previewTrigger('OnALink') },
				],
			},
			{
				id: 'tooltip',
				name: 'Tooltip',
				description: 'A short label for a control, on hover and keyboard focus',
				exports: ['TooltipTrigger', 'Tooltip'],
				stories: [
					{ name: 'Build one', render: modules.tooltip('TooltipPlayground') },
				],
			},
			{
				id: 'toast',
				name: 'Toast',
				description: 'A short message at the bottom of the screen, such as an export finishing, that closes itself',
				summary: 'A short message at the bottom of the screen that closes itself',
				exports: ['ToastQueue', 'ToastRegion', 'Toast'],
				stories: [
					{ name: 'Build one', render: modules.toast('ToastPlayground') },
				],
			},
		],
	},
	{
		name: 'Navigation',
		components: [
			{
				id: 'navigation',
				name: 'Navigation',
				description: 'A page’s navigation: a column beside the page on wider screens, and a drawer behind a button on phones. This sidebar is one, so narrow the window to see its drawer',
				summary: 'A page’s navigation, a sidebar on wide screens and a drawer on phones',
				exports: ['Navigation'],
				stories: [
					{ name: 'Build one', render: modules.navigation('NavigationPlayground') },],
			},
			{
				id: 'breadcrumbs',
				name: 'Breadcrumbs',
				description: 'Where a page sits in a site, as a trail of links up to it. When the trail won’t fit, the crumbs in the middle fold into an ellipsis that opens a menu of them. The bar above this page is one',
				exports: ['Breadcrumbs', 'Breadcrumb'],
				stories: [
					{ name: 'Build one', render: modules.breadcrumbs('BreadcrumbsPlayground') },
				],
			},
			{
				id: 'pagination',
				name: 'Pagination',
				description: 'Buttons to move between the pages of a long table or list. Pages far from the current one fold into a gap, and the row stays the same length as you move through',
				exports: ['Pagination'],
				stories: [
					{ name: 'Build one', render: modules.status('PaginationPlayground') },
					{ name: 'Under a table', render: modules.status('PaginationUnderTable') },
				],
			},
			{
				id: 'link',
				name: 'Link',
				description: 'A link to another page, or a place on this one',
				exports: ['Link'],
				stories: [
					{ name: 'Build one', render: modules.link('LinkPlayground') },
				],
			},
			{
				id: 'navigation-tree',
				name: 'Navigation tree',
				description: 'Links to the pages of a site or tool, in sections, with the current page marked',
				exports: ['NavigationTree', 'NavigationTreeSection', 'NavigationTreeHeader', 'NavigationTreeItem', 'NavigationTreeItemContent'],
				stories: [
					{ name: 'Build one', render: modules.navigationTree('NavigationTreePlayground') },{ name: 'Current page', render: modules.navigationTree('CurrentPage') }],
			},
			{
				id: 'disclosure',
				name: 'Disclosure',
				description: 'A heading that shows or hides what’s under it',
				exports: ['DisclosureGroup', 'Disclosure', 'DisclosureHeader', 'DisclosurePanel'],
				stories: [
					{ name: 'Build one', render: modules.disclosure('DisclosurePlayground') },
				],
			},
			{
				id: 'tabs',
				name: 'Tabs',
				description: 'Panels of content, one shown at a time, picked from a row of tabs. A bar slides to the one you pick',
				exports: ['Tabs', 'TabList', 'Tab', 'TabPanel'],
				stories: [
					{ name: 'Build one', render: modules.tabs('TabsPlayground') },
				],
			},
		],
	},
];

// Grouped by what you're building rather than by kind of control, so a form's pieces are all in one place. The groups
// go in the order you'd build in, and each one's pages A to Z
const regrouped: Record<string, string[]> = {
	Foundations: ['Colour', 'Prose', 'Text effect', 'Typography'],
	Actions: ['Button', 'Chip', 'File trigger', 'Keyboard', 'Toggle button group', 'Toolbar'],
	Forms: ['Calendar', 'Checkbox', 'Colour area', 'Colour field', 'Colour picker', 'Colour slider', 'Colour swatch picker', 'Combo box', 'Date field', 'Date picker', 'Drop zone', 'Number field', 'Radio group', 'Search field', 'Select', 'Slider', 'Switch', 'Text field'],
	Data: ['Avatar', 'Card', 'Code', 'Grid list', 'List', 'Swatch', 'Table', 'Tag group'],
	Feedback: ['Alert', 'Empty state', 'Progress bar', 'Scribble', 'Status', 'Toast'],
	Writing: ['Aside', 'Quote'],
	Conversation: ['Activity', 'Activity group', 'Approval', 'Composer', 'File badge', 'Message', 'Reasoning', 'Sources', 'Stream', 'Suggestions'],
	Overlays: ['Dialog', 'Menu', 'Popover', 'Preview trigger', 'Drawer', 'Tooltip'],
	Navigation: ['Breadcrumbs', 'Disclosure', 'Link', 'Navigation', 'Navigation tree', 'Pagination', 'Tabs'],
};
const entries = new Map(groups.flatMap((group) => group.components).map((entry) => [entry.name, entry]));
export const library: Group[] = Object.entries(regrouped).map(([name, names]) => ({
	name,
	components: names.map((entry) => {
		const found = entries.get(entry);
		if (!found) throw new Error(`No page called ${entry}`);
		return found;
	}),
}));
if (entries.size !== library.reduce((count, group) => count + group.components.length, 0)) throw new Error('A page is in no group');

// Pieces made from the components, each with its own page under Blocks, as /blocks/sign-up-form
export const blocks: Entry[] = [
	{
		id: 'media-card',
		name: 'Media card',
		description: 'An image area, a title and a line under it, and a button or two, on a raised, quiet or brand fill. The image area’s corners are the card’s less its padding, so they stay concentric, and it can hold a component drawn live',
		stories: [
			{ name: 'Build one', render: modules.mediaCard('CardPlayground') },
			{ name: 'A category', render: modules.mediaCard('Category', { name: 'Actions' }) },
			{ name: 'A category, on pine', render: modules.mediaCard('Category', { name: 'Actions', fill: 'pine' }) },
		],
	},
	{
		id: 'chat',
		name: 'Chat',
		description: 'A conversation in a drawer that pushes the page aside, so what’s asked about stays in view. It opens on suggested questions, thinks with a ray over the word, and offers follow-ups after each reply, with Composer at the foot. With Claude, while the preview runs locally, it answers with views drawn from Loupe’s blocks',
		stories: [
			{ name: 'Build one', render: modules.chat('ChatPlayground') },
			{ name: 'With Claude', render: modules.chat('ClaudeChatPlayground') },
		],
	},
];

// The rest of loupe beside the components. Each has its own page, and shows an empty state until there's something in it
export const areas: Entry[] = [
	{
		id: 'blocks',
		name: 'Blocks',
		description: 'Components put together into the pieces a site repeats',
		stories: [],
		empty: () => (
			<EmptyState icon={<Icon name="square-on-square" />} title="No blocks yet">
				Pieces made from the components, such as a sign-up form or a project card, go here once two or three are worth sharing
			</EmptyState>
		),
	},
	{
		id: 'screens',
		name: 'Screens',
		description: 'Whole screens built from the components alone, each filling the window, to see how they hold up together. They’re dummies, and nothing in them is saved',
		stories: [
			{
				name: 'Open one',
				render: () => (
					<ul className="flex w-full flex-col gap-2">
						{screens.map((screen) => (
							<li key={screen.id} className="flex flex-col gap-1">
								<Link href={`/screens/${screen.id}`} className="font-medium">
									{screen.name}
								</Link>
								<p className="text-control text-muted">{screen.description}</p>
							</li>
						))}
					</ul>
				),
			},
		],
	},
	{
		id: 'icons',
		name: 'Icons',
		description: 'Solid icons, drawn in Sketch. Each is named for what it draws, not what it’s for',
		usage: "<Icon name=\"plus\" variant=\"solid\" size={16} /> from '@parchment/icons/react'",
		stories: [
			{ name: 'Solid, drawn at 16px', render: modules.icons('Icons', { variant: 'solid', size: 16 }) },
			// PROTOTYPE: icon motion, see proto/icon-motion.tsx
			{ name: 'Motion, a prototype', render: modules.iconMotion('IconMotionPrototype') },
		],
	},
	// A scratch page for colours with the mark, to drop along with brand.tsx if it isn't kept
	{
		id: 'brand',
		name: 'Brand',
		description: 'Colours to try with the mark, before any of them are settled. Hover a pairing to see its contrast',
		stories: [
			{ name: 'Colours', render: modules.brand('Palette') },
			{ name: 'As a system', render: modules.brand('System') },
			{ name: 'As an app icon', render: modules.brand('AppIcons') },
			{ name: 'Each hue with itself and pine', render: modules.brand('Pairings') },
			{ name: 'Cards', render: modules.brand('Cards') },
			{ name: 'Cropped', render: modules.brand('Crops') },
			{ name: 'With the name', render: modules.brand('Lockups') },
			{ name: 'Curls', render: modules.brand('Curls') },
			{ name: 'Components on colour', render: modules.brand('OnColour') },
			{ name: 'Buttons in each brand colour', render: modules.brand('BrandButtons') },
			{ name: 'Cards with a button', render: modules.brand('ProjectCards') },
		],
	},
	{
		id: 'skills',
		name: 'Skills',
		description: 'What an agent reads before it works on Loupe. Each skill is Markdown kept in the package it’s about, and these pages are drawn from those files, so the two can’t drift',
		stories: skillIndex,
	},
].filter((area) => area.id !== 'screens' || import.meta.env.DEV);
