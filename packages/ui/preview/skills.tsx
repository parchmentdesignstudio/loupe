import { Suspense, lazy } from 'react';
import { Icon } from '@parchment/icons/react';
import type { Entry, Story } from './stories.js';
import { Code, Link, Prose } from '../src/index.js';

// Each skill, as an agent reads it, from the package it's about: skills/loupe here and skills/parchment-icons beside the
// icons. Their own Markdown and scripts, so the pages and the skills can't drift
const skill = import.meta.glob<string>('../skills/loupe/SKILL.md', { query: '?raw', import: 'default', eager: true });
// The ui package's other skills, each a file on its own. One added to skills/ shows here without being named
const others = import.meta.glob<string>(['../skills/*/SKILL.md', '!../skills/loupe/SKILL.md'], { query: '?raw', import: 'default', eager: true });
const references = import.meta.glob<string>('../skills/loupe/references/*.md', { query: '?raw', import: 'default', eager: true });
const drawing = import.meta.glob<string>('../../icons/skills/parchment-icons/SKILL.md', { query: '?raw', import: 'default', eager: true });
const scripts = import.meta.glob<string>('../../icons/skills/parchment-icons/scripts/*', { query: '?raw', import: 'default', eager: true });
// The same scripts as the build highlighted them (highlighted.mjs)
const highlightedScripts = import.meta.glob<string>('../../icons/skills/parchment-icons/scripts/*', { query: '?highlighted=js', import: 'default', eager: true });

// The frontmatter is for the agent that loads it, and the title is the page's own, so the page leaves both out
const body = (source: string) => source.replace(/^---\n[\s\S]*?\n---\n/, '').replace(/^\s*# .*\n/, '');
const fileOf = (path: string) => path.split('/').pop() ?? path;
const idOf = (path: string) => fileOf(path).replace(/\.md$/, '');
const titleOf = (source: string) => source.match(/^# (.*)$/m)?.[1] ?? '';
// What a skill is, from its frontmatter. The rest of that line is when to load it, which is for the agent, so it stops there
const aboutOf = (source: string) => (source.match(/^description: (.*)$/m)?.[1] ?? '').split(/ Use when | Triggers on /)[0].replaceAll("'", '’').replace(/\.$/, '');
const firstSentence = (text: string) => text.split(/\. /)[0];

// A link to another reference opens its page here. Anything else, such as another skill, is for the agent, so it's plain text
const html = (parse: (source: string) => string, source: string) =>
	parse(source)
		.replace(/<a href="(?:references\/)?([\w-]+)\.md(?:#[^"]*)?">(.*?)<\/a>/g, (_, id: string, text: string) => (id in pages ? `<a href="#/skills/${id}">${text}</a>` : text))
		.replace(/<a href="[^"#][^"]*\.md[^"]*">(.*?)<\/a>/g, '$1');

// marked is only fetched on a skill's page, as nothing else in the preview is written in Markdown
const Markdown = lazy(async () => {
	const { marked } = await import('marked');
	const parse = (source: string) => marked.parse(source, { async: false });
	return { default: ({ source }: { source: string }) => <Prose className="w-full max-w-160" dangerouslySetInnerHTML={{ __html: html(parse, source) }} /> };
});

const render = (source: string) => () => (
	<Suspense fallback={null}>
		<Markdown source={source} />
	</Suspense>
);

// Each section is a story, so a long file reads in parts. What comes before the first section is its introduction
function sections(source: string, intro: string): Story[] {
	const [first, ...rest] = body(source).split(/^## /m);
	const parts = rest.map((part) => {
		const [name, ...lines] = part.split('\n');
		return { name, render: render(lines.join('\n')) };
	});
	return first.trim() ? [{ name: intro, render: render(first) }, ...parts] : parts;
}

const [skillSource] = Object.values(skill);
const [drawingSource] = Object.values(drawing);
// What each reference covers, from the skill's own table of them
const covers = new Map([...skillSource.matchAll(/^\| \[([\w-]+)\.md\]\([^)]*\) \| (.*) \|$/gm)].map(([, id, text]) => [id, text]));
const order = [...covers.keys()];
const pages: Record<string, string> = Object.fromEntries(Object.entries(references).map(([path, source]) => [idOf(path), source]));

// A script a skill carries, to copy as the skill says to
function Script({ name, code, highlighted }: { name: string; code: string; highlighted?: string }) {
	return <Code className="w-full" code={code} html={highlighted} title={`scripts/${name}`} copyIcon={<Icon name="square-on-square" />} copiedIcon={<Icon name="checkmark" />} />;
}

function Scripts() {
	return (
		<div className="flex w-full flex-col gap-4">
			{Object.entries(scripts).map(([path, code]) => (
				<Script key={path} name={fileOf(path)} code={code} highlighted={highlightedScripts[path]} />
			))}
		</div>
	);
}

/** The skill for building with Loupe: its rules here, and its references on pages of their own */
export const loupeSkill: Entry = {
	id: 'loupe',
	name: 'Loupe',
	description: 'What an agent needs to know to build with loupe: which component to use over its alternative, which variant applies where, and which tokens are allowed. It’s skills/loupe in the ui package, to be shipped as a plugin',
	summary: 'Which component, variant and token to use when building with Loupe',
	stories: sections(skillSource, 'What it is'),
};

/** A page for each of the Loupe skill's references, in the order the skill lists them */
export const skillPages: Entry[] = Object.entries(pages)
	.toSorted(([a], [b]) => order.indexOf(a) - order.indexOf(b))
	.map(([id, source]) => ({
		id,
		name: titleOf(source),
		description: covers.get(id) ?? '',
		stories: sections(source, 'Start here'),
	}));

/** The skill for drawing the icons, which is the icons' drawing guide too, so it's under Icons as well as Skills */
export const drawingSkill: Entry = {
	id: 'parchment-icons',
	name: 'Drawing icons',
	description: 'How an agent draws, names and ships the icons: what keeps the solid set lighter than the line one, the rules its shapes follow, and the way from Sketch to the package. It’s skills/parchment-icons in the icons package',
	summary: 'How the icons are drawn, named and shipped, from Sketch to the package',
	stories: [...sections(drawingSource, 'What it is'), { name: 'Scripts', render: Scripts }],
};

/** The ui package's other skills, a page each, named and described by the skill's own file */
export const uiSkills: Entry[] = Object.entries(others)
	.map(([path, source]) => {
		const id = path.split('/').at(-2) ?? path;
		const about = aboutOf(source);
		return { id, name: titleOf(source), description: `${about}. It’s skills/${id} in the ui package`, summary: firstSentence(about), stories: sections(source, 'What it is') };
	})
	.toSorted((a, b) => a.name.localeCompare(b.name));

// Every skill, with where its page is and where its files are kept
const skills = [
	{ entry: loupeSkill, path: 'skills/loupe', folder: 'packages/ui/skills/loupe' },
	{ entry: drawingSkill, path: 'skills/parchment-icons', folder: 'packages/icons/skills/parchment-icons' },
	...uiSkills.map((entry) => ({ entry, path: `skills/${entry.id}`, folder: `packages/ui/skills/${entry.id}` })),
];

/** The Skills page: each skill, what it's for and the folder it's kept in */
export const skillIndex: Story[] = [
	{
		name: 'Read one',
		render: () => (
			<ul className="flex w-full flex-col gap-4">
				{skills.map(({ entry, path, folder }) => (
					<li key={entry.id} className="flex flex-col gap-1">
						<Link href={`#/${path}`} className="font-medium">
							{entry.name}
						</Link>
						<p className="text-control text-muted">{entry.summary}</p>
						<code className="font-mono text-label text-muted">{folder}</code>
					</li>
				))}
			</ul>
		),
	},
];
