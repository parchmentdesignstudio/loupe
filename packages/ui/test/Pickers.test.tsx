import { User } from '@react-aria/test-utils';
import { render, screen, within } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { ComboBox } from '../src/ComboBox.js';
import { ListBoxItem } from '../src/ListBox.js';
import { Select } from '../src/Select.js';
import { expectAccessible } from './accessible.js';

const services = [
	{ id: 'identity', name: 'Brand identity' },
	{ id: 'website', name: 'Website' },
	{ id: 'type', name: 'Typeface' },
];

describe('Select', () => {
	it('opens its list and picks an option with the keyboard', async () => {
		const user = userEvent.setup();
		const onChange = vi.fn();
		render(
			<Select label="Service" placeholder="Choose a service" items={services} onChange={onChange}>
				{(item) => <ListBoxItem id={item.id}>{item.name}</ListBoxItem>}
			</Select>,
		);
		const button = screen.getByRole('button', { name: /Service/ });
		expect(button.textContent).toContain('Choose a service');
		await user.tab();
		await user.keyboard('{ArrowDown}');
		const listbox = await screen.findByRole('listbox');
		expect(within(listbox).getAllByRole('option')).toHaveLength(3);
		await user.keyboard('{ArrowDown}{Enter}');
		expect(onChange).toHaveBeenLastCalledWith('website');
		expect(button.textContent).toContain('Website');
	});

	it('shows its error to screen readers', () => {
		render(
			<Select label="Service" items={services} isInvalid errorMessage="Choose a service">
				{(item) => <ListBoxItem id={item.id}>{item.name}</ListBoxItem>}
			</Select>,
		);
		expect(screen.getByText('Choose a service')).toBeTruthy();
	});

	it('supports multiple selection', async () => {
		const user = userEvent.setup();
		const onChange = vi.fn();
		render(
			<Select selectionMode="multiple" label="Services" items={services} onChange={onChange}>
				{(item) => <ListBoxItem id={item.id}>{item.name}</ListBoxItem>}
			</Select>,
		);
		await user.click(screen.getByRole('button', { name: /Services/ }));
		const listbox = await screen.findByRole('listbox');
		await user.click(within(listbox).getByRole('option', { name: 'Brand identity' }));
		await user.click(within(listbox).getByRole('option', { name: 'Typeface' }));
		expect(onChange).toHaveBeenLastCalledWith(['identity', 'type']);
	});

	it.each(['mouse', 'keyboard', 'touch'] as const)('selects an option via %s', async (interactionType) => {
		const testUser = new User({ interactionType });
		const onChange = vi.fn();
		render(
			<Select label="Service" placeholder="Choose a service" items={services} onChange={onChange}>
				{(item) => <ListBoxItem id={item.id}>{item.name}</ListBoxItem>}
			</Select>,
		);
		const select = testUser.createTester('Select', { root: screen.getByRole('button', { name: /Service/ }) });
		await select.toggleOptionSelection({ option: 'Typeface' });
		expect(onChange).toHaveBeenLastCalledWith('type');
		expect(select.getTrigger().textContent).toContain('Typeface');
	});
});

describe('ComboBox', () => {
	it('filters its options as you type', async () => {
		const user = userEvent.setup();
		render(
			<ComboBox label="Service" defaultItems={services}>
				{(item) => <ListBoxItem id={item.id}>{item.name}</ListBoxItem>}
			</ComboBox>,
		);
		await user.type(screen.getByRole('combobox', { name: 'Service' }), 'type');
		const listbox = await screen.findByRole('listbox');
		expect(within(listbox).getAllByRole('option').map((o) => o.textContent)).toEqual(['Typeface']);
	});

	it('supports multiple selection', async () => {
		const user = userEvent.setup();
		const onChange = vi.fn();
		render(
			<ComboBox selectionMode="multiple" label="Services" defaultItems={services} onChange={onChange}>
				{(item) => <ListBoxItem id={item.id}>{item.name}</ListBoxItem>}
			</ComboBox>,
		);
		await user.click(screen.getByRole('button', { name: /Show suggestions/ }));
		const listbox = await screen.findByRole('listbox');
		await user.click(within(listbox).getByRole('option', { name: 'Brand identity' }));
		await user.click(within(listbox).getByRole('option', { name: 'Website' }));
		expect(onChange).toHaveBeenLastCalledWith(['identity', 'website']);
	});

	it.each(['mouse', 'keyboard'] as const)('picks an option via %s', async (interactionType) => {
		const testUser = new User({ interactionType });
		const onChange = vi.fn();
		render(
			<ComboBox data-testid="service-combobox" label="Service" defaultItems={services} onChange={onChange}>
				{(item) => <ListBoxItem id={item.id}>{item.name}</ListBoxItem>}
			</ComboBox>,
		);
		const combobox = testUser.createTester('ComboBox', { root: screen.getByTestId('service-combobox') });
		await combobox.toggleOptionSelection({ option: 'Website' });
		expect(onChange).toHaveBeenLastCalledWith('website');
	});
});

describe('Pickers', () => {
	it('have nothing for axe to flag', async () => {
		const { container } = render(
			<>
				<Select label="Service" items={services} description="The main thing you need">
					{(item) => <ListBoxItem id={item.id}>{item.name}</ListBoxItem>}
				</Select>
				<ComboBox label="Typeface" defaultItems={services}>
					{(item) => <ListBoxItem id={item.id}>{item.name}</ListBoxItem>}
				</ComboBox>
			</>,
		);
		await expectAccessible(container);
	});
});
