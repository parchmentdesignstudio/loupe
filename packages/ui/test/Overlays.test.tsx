import { User } from '@react-aria/test-utils';
import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Button } from '../src/Button.js';
import { Dialog, DialogActions, DialogClose, DialogHeading, DialogTrigger, Modal } from '../src/Dialog.js';
import { Menu, MenuItem, MenuSeparator, MenuTrigger, SubmenuTrigger } from '../src/Menu.js';
import { Popover } from '../src/Popover.js';
import { Tooltip, TooltipTrigger } from '../src/Tooltip.js';
import { expectAccessible } from './accessible.js';

function RenameDialog() {
	return (
		<DialogTrigger>
			<Button>Rename</Button>
			<Modal>
				<Dialog>
					<DialogHeading>Rename project</DialogHeading>
					<DialogClose />
					<DialogActions>
						<Button slot="close" variant="secondary">
							Cancel
						</Button>
					</DialogActions>
				</Dialog>
			</Modal>
		</DialogTrigger>
	);
}

describe('Modal', () => {
	it('opens named by its heading, and Escape closes it', async () => {
		const user = userEvent.setup();
		render(<RenameDialog />);
		await user.click(screen.getByRole('button', { name: 'Rename' }));
		expect(screen.getByRole('dialog', { name: 'Rename project' })).toBeTruthy();
		await user.keyboard('{Escape}');
		expect(screen.queryByRole('dialog')).toBeNull();
	});

	it('closes from its close button', async () => {
		const user = userEvent.setup();
		render(<RenameDialog />);
		await user.click(screen.getByRole('button', { name: 'Rename' }));
		await user.click(screen.getByRole('button', { name: 'Close' }));
		expect(screen.queryByRole('dialog')).toBeNull();
	});

	it('has nothing for axe to flag', async () => {
		const user = userEvent.setup();
		render(<RenameDialog />);
		await user.click(screen.getByRole('button', { name: 'Rename' }));
		await expectAccessible(screen.getByRole('dialog'));
	});
});

describe('Popover', () => {
	it('opens a dialog beside its button', async () => {
		const user = userEvent.setup();
		render(
			<DialogTrigger>
				<Button>Share</Button>
				<Popover showArrow>
					<Dialog aria-label="Share link">Anyone with the link can view</Dialog>
				</Popover>
			</DialogTrigger>,
		);
		await user.click(screen.getByRole('button', { name: 'Share' }));
		expect(screen.getByRole('dialog', { name: 'Share link' })).toBeTruthy();
	});
});

describe('Menu', () => {
	it('runs an action picked with the keyboard', async () => {
		const user = userEvent.setup();
		const onAction = vi.fn();
		render(
			<MenuTrigger>
				<Button>Project</Button>
				<Menu onAction={onAction}>
					<MenuItem id="rename">Rename</MenuItem>
					<MenuItem id="delete" variant="danger">
						Delete
					</MenuItem>
				</Menu>
			</MenuTrigger>,
		);
		await user.tab();
		await user.keyboard('{Enter}');
		expect(screen.getAllByRole('menuitem')).toHaveLength(2);
		await user.keyboard('{ArrowDown}{Enter}');
		expect(onAction.mock.lastCall?.[0]).toBe('delete');
		expect(screen.queryByRole('menu')).toBeNull();
	});

	it('forwards menu and separator classes and opens submenus', async () => {
		const user = userEvent.setup();
		render(
			<MenuTrigger>
				<Button>Actions</Button>
				<Menu className="min-w-48">
					<MenuItem id="edit">Edit</MenuItem>
					<MenuSeparator className="my-2" />
					<SubmenuTrigger>
						<MenuItem id="share">Share</MenuItem>
						<Menu>
							<MenuItem id="copy">Copy link</MenuItem>
						</Menu>
					</SubmenuTrigger>
				</Menu>
			</MenuTrigger>,
		);
		await user.click(screen.getByRole('button', { name: 'Actions' }));
		expect(screen.getByRole('menu').className).toContain('min-w-48');
		expect(screen.getByRole('separator').className).toContain('my-2');
		await user.hover(screen.getByRole('menuitem', { name: 'Share' }));
		expect(await screen.findByRole('menuitem', { name: 'Copy link' })).toBeTruthy();
	});

	it.each(['mouse', 'keyboard'] as const)('opens and triggers items and submenus via %s', async (interactionType) => {
		const testUser = new User({ interactionType });
		const onAction = vi.fn();
		render(
			<MenuTrigger>
				<Button>Actions</Button>
				<Menu onAction={onAction}>
					<MenuItem id="edit">Edit</MenuItem>
					<SubmenuTrigger>
						<MenuItem id="share">Share</MenuItem>
						<Menu onAction={onAction}>
							<MenuItem id="copy">Copy link</MenuItem>
						</Menu>
					</SubmenuTrigger>
				</Menu>
			</MenuTrigger>,
		);
		const menu = testUser.createTester('Menu', { root: screen.getByRole('button', { name: 'Actions' }) });
		await menu.open();
		const submenu = await menu.openSubmenu({ submenuTrigger: 'Share' });
		await submenu.toggleOptionSelection({ option: 'Copy link' });
		expect(onAction.mock.lastCall?.[0]).toBe('copy');
	});
});

const sendTooltip = (showArrow?: boolean) => (
	<TooltipTrigger>
		<Button shape="full" aria-label="Send">
			<svg aria-hidden="true" />
		</Button>
		<Tooltip showArrow={showArrow}>Send message</Tooltip>
	</TooltipTrigger>
);

describe('Tooltip', () => {
	it('shows for keyboard focus and describes its control', async () => {
		const user = userEvent.setup();
		render(
			<TooltipTrigger>
				<Button shape="full" aria-label="Send">
					<svg aria-hidden="true" />
				</Button>
				<Tooltip>Send message</Tooltip>
			</TooltipTrigger>,
		);
		await user.tab();
		const tooltip = await screen.findByRole('tooltip');
		expect(tooltip.textContent).toContain('Send message');
		expect(screen.getByRole('button').getAttribute('aria-describedby')).toBe(tooltip.id);
	});

	it('points at its control only with showArrow', async () => {
		const user = userEvent.setup();
		const { rerender } = render(sendTooltip());
		await user.tab();
		expect((await screen.findByRole('tooltip')).querySelector('svg')).toBeNull();
		rerender(sendTooltip(true));
		expect(screen.getByRole('tooltip').querySelector('svg')).not.toBeNull();
	});
});
