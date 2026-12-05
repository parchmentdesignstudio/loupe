import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Chip, ChipGroup } from '../src/Chip.js';
import { expectAccessible } from './accessible.js';

describe('Chip', () => {
	it('presses, by pointer and keyboard', async () => {
		const user = userEvent.setup();
		const onPress = vi.fn();
		render(<Chip onPress={onPress}>A new website</Chip>);
		await user.click(screen.getByRole('button', { name: 'A new website' }));
		await user.keyboard('{Enter}');
		expect(onPress).toHaveBeenCalledTimes(2);
	});

	it('comes in three sizes, large unless set', () => {
		render(
			<>
				<Chip>Large</Chip>
				<Chip size="small">Small</Chip>
			</>,
		);
		expect(screen.getByRole('button', { name: 'Large' }).className.split(' ')).toContain('py-(--chip-padding-y)');
		expect(screen.getByRole('button', { name: 'Small' }).className.split(' ')).toContain('py-(--chip-small-padding-y)');
	});

	it('supports raised, outline and dashed variants', () => {
		render(
			<>
				<Chip variant="raised">Raised</Chip>
				<Chip variant="outline">Outline</Chip>
				<Chip variant="dashed">Dashed</Chip>
			</>,
		);
		expect(screen.getByRole('button', { name: 'Raised' }).className).toContain('shadow-raised');
		expect(screen.getByRole('button', { name: 'Outline' }).className).not.toContain('shadow-raised');
		expect(screen.getByRole('button', { name: 'Outline' }).className).toContain('before:border-bleed/12');
		expect(screen.getByRole('button', { name: 'Dashed' }).className).toContain('before:border-dashed');
	});

	it('groups under a name', () => {
		render(
			<ChipGroup aria-label="Or start with">
				<Chip>A new website</Chip>
			</ChipGroup>,
		);
		expect(screen.getByRole('group', { name: 'Or start with' })).toBeTruthy();
	});

	it('has nothing for axe to flag, in a group', async () => {
		const { container } = render(
			<ChipGroup aria-label="Or start with">
				<Chip>A new website</Chip>
				<Chip>Rework my site</Chip>
			</ChipGroup>,
		);
		await expectAccessible(container);
	});
});
