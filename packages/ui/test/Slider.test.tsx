import { installPointerEvent } from '@react-aria/test-utils';
import { fireEvent, render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Slider } from '../src/Slider.js';
import { expectAccessible } from './accessible.js';

installPointerEvent();

describe('Slider', () => {
	it('moves with the arrow keys, within its limits, and shows its value', async () => {
		const user = userEvent.setup();
		const onChange = vi.fn();
		render(<Slider label="Padding" defaultValue={0.38} minValue={0} maxValue={0.4} step={0.01} formatOptions={{ style: 'percent' }} onChange={onChange} />);
		const slider = screen.getByRole('slider', { name: 'Padding' });
		expect(screen.getByText('38%')).toBeTruthy();
		await user.tab();
		expect(document.activeElement).toBe(slider);
		await user.keyboard('{ArrowRight}');
		expect(screen.getByText('39%')).toBeTruthy();
		await user.keyboard('{ArrowRight}{ArrowRight}');
		expect(screen.getByText('40%')).toBeTruthy();
		expect(onChange).toHaveBeenLastCalledWith(0.4);
		await user.keyboard('{Home}');
		expect(screen.getByText('0%')).toBeTruthy();
	});

	it('makes a range with a thumb for each end', async () => {
		const user = userEvent.setup();
		render(<Slider label="Budget" defaultValue={[5, 15]} minValue={0} maxValue={30} thumbLabels={['Minimum', 'Maximum']} />);
		const [minimum, maximum] = screen.getAllByRole('slider');
		expect(minimum.getAttribute('aria-label')).toBe('Minimum');
		expect(maximum.getAttribute('aria-label')).toBe('Maximum');
		expect(screen.getByText('5 – 15')).toBeTruthy();
		await user.tab();
		await user.keyboard('{ArrowRight}');
		expect(screen.getByText('6 – 15')).toBeTruthy();
	});

	it('describes its thumb with its description', () => {
		render(<Slider label="Size" description="Of the layer, against the canvas" defaultValue={1} minValue={0.1} maxValue={1.5} step={0.01} />);
		const description = screen.getByText('Of the layer, against the canvas');
		expect(screen.getByRole('slider').getAttribute('aria-describedby')).toContain(description.id);
	});

	it('moves when its thumb is dragged along the track', () => {
		const onChange = vi.fn();
		const rectSpy = vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockReturnValue({
			top: 0,
			left: 0,
			right: 100,
			bottom: 24,
			width: 100,
			height: 24,
			x: 0,
			y: 0,
			toJSON: () => {},
		});
		try {
			render(<Slider label="Volume" defaultValue={0} minValue={0} maxValue={100} onChange={onChange} />);
			const thumb = screen.getByRole('slider', { name: 'Volume' }).parentElement!.parentElement!;
			fireEvent.pointerDown(thumb, { button: 0, pointerId: 1, pageX: 0 });
			fireEvent.pointerMove(thumb, { pointerId: 1, pageX: 50 });
			fireEvent.pointerUp(thumb, { pointerId: 1, pageX: 50 });
			expect(onChange).toHaveBeenLastCalledWith(50);
			expect(screen.getByText('50')).toBeTruthy();
		} finally {
			rectSpy.mockRestore();
		}
	});

	it('has nothing for axe to flag', async () => {
		const { container } = render(
			<>
				<Slider label="Padding" defaultValue={0.12} minValue={0} maxValue={0.4} step={0.01} formatOptions={{ style: 'percent' }} />
				<Slider label="Budget" defaultValue={[5, 15]} minValue={0} maxValue={30} thumbLabels={['Minimum', 'Maximum']} />
				<Slider label="Size" defaultValue={1} isDisabled />
			</>,
		);
		await expectAccessible(container);
	});
});
