import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Activity } from '../src/Activity.js';
import { MessageList } from '../src/Message.js';
import { expectAccessible } from './accessible.js';

describe('Activity', () => {
	it('says what was done, in a conversation’s log', async () => {
		const { container } = render(
			<MessageList aria-label="Conversation">
				<Activity>Read the forms guide</Activity>
			</MessageList>,
		);
		expect(screen.getByText('Read the forms guide').closest('p')?.dataset.state).toBe('done');
		await expectAccessible(container);
	});

	it('keeps its words while it’s under way', () => {
		render(<Activity state="working">Drawing the view</Activity>);
		expect(screen.getAllByText('Drawing the view').length).toBeGreaterThan(0);
	});

	it('marks only a failure as danger', () => {
		const { container, rerender } = render(<Activity state="failed">Saving the view didn’t work</Activity>);
		expect(container.querySelector('svg')?.getAttribute('class')).toContain('text-danger');
		rerender(<Activity state="stopped">Saving the view wasn’t run</Activity>);
		expect(container.querySelector('svg')?.getAttribute('class')).not.toContain('text-danger');
	});
});
