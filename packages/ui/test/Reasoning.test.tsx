import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { Reasoning } from '../src/Reasoning.js';
import { expectAccessible } from './accessible.js';

describe('Reasoning', () => {
	it('is shut until its heading is pressed', async () => {
		const { container } = render(
			<Reasoning>
				<p>A table suits five records.</p>
			</Reasoning>,
		);
		const heading = screen.getByRole('button', { name: 'Thought it through' });
		expect(heading.getAttribute('aria-expanded')).toBe('false');
		await userEvent.setup().click(heading);
		expect(heading.getAttribute('aria-expanded')).toBe('true');
		await expectAccessible(container);
	});

	it('says it’s thinking while it is', () => {
		render(
			<Reasoning isThinking>
				<p>A table suits five records.</p>
			</Reasoning>,
		);
		expect(screen.getByRole('button', { name: 'Thinking' })).toBeTruthy();
	});

	it('can start open', () => {
		render(
			<Reasoning defaultExpanded label="How it got there">
				<p>A table suits five records.</p>
			</Reasoning>,
		);
		expect(screen.getByRole('button', { name: 'How it got there' }).getAttribute('aria-expanded')).toBe('true');
	});
});
