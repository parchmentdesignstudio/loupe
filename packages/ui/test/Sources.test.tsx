import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { Source, Sources, sourcesThatFit } from '../src/Sources.js';
import { expectAccessible } from './accessible.js';

const four = (
	<Sources maxVisible={3}>
		<Source href="/work/form-builder">Form builder</Source>
		<Source href="/work/add-ons">Add-ons</Source>
		<Source href="/cv">CV</Source>
		<Source href="https://www.awwwards.com/">Awwwards</Source>
	</Sources>
);

describe('Sources', () => {
	it('lists the pages a reply drew on, as links', async () => {
		const { container } = render(
			<Sources>
				<Source href="/work/form-builder">Form builder</Source>
				<Source href="/cv">CV</Source>
			</Sources>,
		);
		expect(screen.getByRole('list', { name: 'Sources' })).toBeTruthy();
		expect(screen.getByRole('link', { name: 'Form builder' }).getAttribute('href')).toBe('/work/form-builder');
		expect(screen.getAllByRole('listitem')).toHaveLength(2);
		await expectAccessible(container);
	});

	it('opens another site in a new tab, and says so', () => {
		render(
			<Sources>
				<Source href="https://www.awwwards.com/">Awwwards</Source>
			</Sources>,
		);
		const link = screen.getByRole('link', { name: 'Awwwards (opens in a new tab)' });
		expect(link.getAttribute('target')).toBe('_blank');
		expect(link.getAttribute('rel')).toBe('noopener noreferrer');
	});

	it('shows as many as fit on one line, with room for the chip for the rest', () => {
		expect(sourcesThatFit([80, 40, 60], 30, 8, 200)).toBe(3);
		expect(sourcesThatFit([80, 40, 60, 50], 30, 8, 200)).toBe(2);
		expect(sourcesThatFit([300, 40], 30, 8, 200)).toBe(1);
	});

	it('shows the first few, and the rest when asked', async () => {
		render(four);
		expect(screen.getAllByRole('link')).toHaveLength(3);
		await userEvent.click(screen.getByRole('button', { name: 'Show 1 more source' }));
		expect(screen.getAllByRole('link')).toHaveLength(4);
		expect(screen.queryByRole('button')).toBeNull();
	});

	it('defaults to two visible sources and a chip for the rest', async () => {
		render(
			<Sources>
				<Source href="/work/form-builder">Form builder</Source>
				<Source href="/work/add-ons">Add-ons</Source>
				<Source href="/cv">CV</Source>
				<Source href="https://www.awwwards.com/">Awwwards</Source>
				<Source href="/about">About</Source>
			</Sources>,
		);
		expect(screen.getAllByRole('link')).toHaveLength(2);
		const more = screen.getByRole('button', { name: 'Show 3 more sources' });
		expect(more.textContent).toBe('+3');
		await userEvent.click(more);
		expect(screen.getAllByRole('link')).toHaveLength(5);
	});

	it('moves focus to the first it showed, from the keyboard', async () => {
		render(
			<Sources maxVisible={1}>
				<Source href="/work/form-builder">Form builder</Source>
				<Source href="/cv">CV</Source>
			</Sources>,
		);
		await userEvent.tab();
		await userEvent.tab();
		expect(document.activeElement?.getAttribute('aria-label')).toBe('Show 1 more source');
		await userEvent.keyboard('{Enter}');
		expect(document.activeElement?.textContent).toBe('CV');
	});
});
