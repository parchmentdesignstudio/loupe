import { type Entry, areas, blocks, library } from './stories.js';
import { drawingSkill, loupeSkill, skillPages, uiSkills } from './skills.js';

// Where each page sits in loupe. The components are under ui, as /ui/button, the blocks under Blocks, as
// /blocks/sign-up-form, and the other areas sit at the top, as /icons

export interface Crumb {
	name: string;
	href?: string;
}

const ui: Crumb = { name: 'ui', href: '/ui' };
const skills: Crumb = { name: 'Skills', href: '/skills' };
const blocksArea = areas.find((area) => area.id === 'blocks')!;

interface Page {
	entry?: Entry;
	trail: Crumb[];
}

const pages = new Map<string, Page>([['ui', { trail: [{ name: 'ui' }] }]]);
for (const area of areas) pages.set(area.id, { entry: area, trail: [{ name: area.name }] });
for (const group of library) for (const entry of group.components) pages.set(`ui/${entry.id}`, { entry, trail: [ui, { name: group.name }, { name: entry.name }] });
// The skill for drawing icons is one page at two addresses: under Icons, as how they're drawn, and under Skills with the
// others. The one under Skills is set last, so it's the address a link to the page takes
pages.set('icons/drawing', { entry: drawingSkill, trail: [{ name: 'Icons', href: '/icons' }, { name: 'Drawing' }] });
pages.set('skills/loupe', { entry: loupeSkill, trail: [skills, { name: loupeSkill.name }] });
for (const entry of [drawingSkill, ...uiSkills]) pages.set(`skills/${entry.id}`, { entry, trail: [skills, { name: entry.name }] });
for (const entry of skillPages) pages.set(`skills/${entry.id}`, { entry, trail: [skills, { name: loupeSkill.name, href: '/skills/loupe' }, { name: entry.name }] });
for (const entry of blocks) pages.set(`blocks/${entry.id}`, { entry, trail: [{ name: blocksArea.name, href: '/blocks' }, { name: entry.name }] });

const paths = new Map([...pages].flatMap(([path, page]) => (page.entry ? [[page.entry, path] as const] : [])));

/** Every page's address, as ui/button */
export const addresses = () => [...pages.keys()];

/** An entry's address, as /ui/button */
export const href = (entry: Entry) => `/${paths.get(entry)}`;

/** The page at an address without its first slash, as ui/button, or nothing if there isn't one */
export const pageAt = (path: string) => pages.get(path);

/**
 * Where an address that's moved now lives: the components were at the top, as /button, before they moved under ui.
 * There's no page for loupe itself yet, so its address opens ui
 */
export function forward(path: string) {
	if (path === '') return 'ui';
	if (!pages.has(path) && pages.has(`ui/${path}`)) return `ui/${path}`;
	return undefined;
}
