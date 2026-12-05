import type { ComponentType } from 'react';
import { ChatScreen } from './chat.js';
import { ComposeScreen } from './compose.js';
import { LeadsScreen } from './leads.js';

// Whole screens built from loupe alone, each at its own address and filling the window, to see how the components hold
// up together. They're dummies: nothing is saved. They stay out of the published preview, as their made-up data still
// reads like a real business's

export interface Screen {
	id: string;
	name: string;
	description: string;
	render: ComponentType;
}

// Compose's panel is in a pull request's preview as Compose is, and not on the site
const compose: Screen[] = import.meta.env.DEV || LOUPE_COMPOSE ? [{ id: 'compose', name: 'Compose', description: 'Compose’s panel in every state it has, side by side', render: ComposeScreen }] : [];

export const screens: Screen[] = !import.meta.env.DEV ? compose : [
	...compose,
	{
		id: 'leads',
		name: 'Leads',
		description: 'A CRM’s list of leads: a sidebar of sections, search, filters, tabs by status, a sortable table you can choose rows in, and pages',
		render: LeadsScreen,
	},
	{
		id: 'chat',
		name: 'Chat',
		description: 'An assistant in a bookkeeping app, with every part a chat uses in place: conversations that answer, ask first, are turned down, fail and are stopped, to step through or play',
		render: ChatScreen,
	},
];

/** The screen at an address such as screens/leads, or screens/leads/calls for a link inside it */
export const screenAt = (path: string) => (path.startsWith('screens/') ? screens.find((screen) => path.split('/')[1] === screen.id) : undefined);
