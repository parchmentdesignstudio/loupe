import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Approval } from '../src/Approval.js';
import { Code } from '../src/Code.js';
import { expectAccessible } from './accessible.js';

describe('Approval', () => {
	it('asks, with a button for each answer', async () => {
		const onApprove = vi.fn();
		const onDeny = vi.fn();
		const { container } = render(
			<Approval onApprove={onApprove} onDeny={onDeny}>
				Save this view as invoices.json?
			</Approval>,
		);
		expect(screen.getByRole('group', { name: 'Save this view as invoices.json?' })).toBeTruthy();
		const user = userEvent.setup();
		await user.click(screen.getByRole('button', { name: 'Approve' }));
		await user.click(screen.getByRole('button', { name: 'Deny' }));
		expect(onApprove).toHaveBeenCalledOnce();
		expect(onDeny).toHaveBeenCalledOnce();
		await expectAccessible(container);
	});

	it('takes its buttons away once an answer is sent, so it can’t be answered twice', () => {
		render(<Approval isPending>Save this view as invoices.json?</Approval>);
		expect(screen.queryByRole('button')).toBeNull();
		expect(screen.getAllByText('Sending your answer').length).toBeGreaterThan(0);
	});

	it('is a line saying how it ended, once it has', () => {
		const { rerender } = render(<Approval outcome="approved">Save this view as invoices.json?</Approval>);
		expect(screen.getByText('Approved')).toBeTruthy();
		expect(screen.queryByRole('group')).toBeNull();
		rerender(<Approval outcome="denied">Save this view as invoices.json?</Approval>);
		expect(screen.getByText('Denied')).toBeTruthy();
		rerender(
			<Approval outcome="ended" outcomeLabel="Stopped before it was answered">
				Save this view as invoices.json?
			</Approval>,
		);
		expect(screen.getByText('Stopped before it was answered')).toBeTruthy();
	});

	it('shows what it would do under the question', async () => {
		const { container } = render(<Approval details={<Code title="invoices.json" code='{ "title": "Overdue" }' isCopyable={false} />}>Save this view as invoices.json?</Approval>);
		expect(screen.getByRole('group', { name: 'Save this view as invoices.json?' }).textContent).toContain('invoices.json');
		await expectAccessible(container);
	});
});
