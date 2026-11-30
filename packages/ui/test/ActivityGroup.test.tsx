import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { Activity } from '../src/Activity.js';
import { ActivityGroup } from '../src/ActivityGroup.js';
import { expectAccessible } from './accessible.js';

describe('ActivityGroup', () => {
	it('shows every line while it’s under way', () => {
		render(
			<ActivityGroup state="working" label="Read 2 guides">
				<Activity>Read the forms guide</Activity>
				<Activity state="working">Reading the tables guide</Activity>
			</ActivityGroup>,
		);
		expect(screen.queryByRole('button')).toBeNull();
		expect(screen.getByText('Read the forms guide')).toBeTruthy();
	});

	it('folds into one line once it’s done, which opens to the lines', async () => {
		const { container } = render(
			<ActivityGroup label="Read 2 guides">
				<Activity>Read the forms guide</Activity>
				<Activity>Read the tables guide</Activity>
			</ActivityGroup>,
		);
		const header = screen.getByRole('button', { name: 'Read 2 guides' });
		expect(header.getAttribute('aria-expanded')).toBe('false');
		await userEvent.click(header);
		expect(header.getAttribute('aria-expanded')).toBe('true');
		await expectAccessible(container);
	});

	it('marks only a failed run as danger', () => {
		const { container, rerender } = render(
			<ActivityGroup state="failed" label="Drawing the view didn’t work">
				<Activity state="failed">Drawing the view didn’t work</Activity>
			</ActivityGroup>,
		);
		expect(container.querySelector('button svg')?.getAttribute('class')).toContain('text-danger');
		rerender(
			<ActivityGroup state="stopped" label="Drawing the view was stopped">
				<Activity state="stopped">Drawing the view was stopped</Activity>
			</ActivityGroup>,
		);
		expect(container.querySelector('button svg')?.getAttribute('class')).not.toContain('text-danger');
	});
});
