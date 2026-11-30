import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Button } from '../src/Button.js';
import { expectAccessible } from './accessible.js';

describe('Button', () => {
	it('presses with a click, Enter and Space', async () => {
		const user = userEvent.setup();
		const onPress = vi.fn();
		render(<Button onPress={onPress}>Schedule call</Button>);
		await user.click(screen.getByRole('button', { name: 'Schedule call' }));
		await user.keyboard('{Enter}');
		await user.keyboard(' ');
		expect(onPress).toHaveBeenCalledTimes(3);
	});

	it('shows its focus ring for keyboard focus only', async () => {
		const user = userEvent.setup();
		render(<Button>Schedule call</Button>);
		const button = screen.getByRole('button');
		await user.click(button);
		expect(button.hasAttribute('data-focus-visible')).toBe(false);
		expect(button.className.split(' ')).toContain('outline-0');
		await user.tab();
		await user.tab({ shift: true });
		expect(button.hasAttribute('data-focus-visible')).toBe(true);
		expect(button.className.split(' ')).toContain('data-focus-visible:outline-2');
	});

	it('takes no presses when disabled', async () => {
		const user = userEvent.setup();
		const onPress = vi.fn();
		render(
			<Button onPress={onPress} isDisabled>
				Schedule call
			</Button>,
		);
		await user.click(screen.getByRole('button'));
		expect(onPress).not.toHaveBeenCalled();
		const button = screen.getByRole('button');
		expect(button.hasAttribute('data-disabled')).toBe(true);
		const classes = button.className.split(' ');
		expect(classes).toContain('data-disabled:text-muted');
		expect(classes).toContain('data-disabled:shadow-none');
		expect(button.className).not.toContain('opacity-40');
	});

	it('adds a className to its own classes, as a string or a function of its state', () => {
		render(
			<>
				<Button className="px-6">Wide</Button>
				<Button className={({ isDisabled }) => (isDisabled ? 'px-8' : 'px-6')} isDisabled>
					Wider
				</Button>
			</>,
		);
		const [wide, wider] = screen.getAllByRole('button');
		expect(wide.className).toContain('px-6');
		expect(wide.className).not.toContain('px-4');
		expect(wider.className).toContain('px-8');
		// Joined rather than merged, so its own padding stays: a site sets --button-padding-x to change it
		expect(wide.className.split(' ')).toContain('px-[calc(var(--button-padding-x)+var(--tray))]');
		expect(wider.className.split(' ')).toContain('px-[calc(var(--button-padding-x)+var(--tray))]');
	});

	it('puts an icon at the start or end, and pads that side less', () => {
		render(
			<>
				<Button start={<svg data-testid="plus" aria-hidden="true" />}>New project</Button>
				<Button size="small" end={<svg data-testid="arrow" aria-hidden="true" />}>
					Continue
				</Button>
			</>,
		);
		const [start, end] = screen.getAllByRole('button');
		expect(start.firstElementChild?.firstElementChild).toBe(screen.getByTestId('plus'));
		expect(start.textContent).toBe('New project');
		// The label carries 4px each side, so the icon's side pads only the button's own padding
		expect(start.className.split(' ')).toContain('px-[calc(var(--button-padding-x)+var(--tray))]');
		expect(start.querySelector('span span')?.className.split(' ')).toContain('px-[round(1em*4/13,1px)]');
		expect(end.firstElementChild?.lastElementChild).toBe(screen.getByTestId('arrow'));
		expect(end.className.split(' ')).toContain('px-[calc(var(--button-small-padding-x)+var(--tray))]');
	});

	it('keeps a circle round at either size', () => {
		render(
			<>
				<Button shape="full" aria-label="Send">
					<svg aria-hidden="true" />
				</Button>
				<Button shape="full" size="small" aria-label="Close">
					<svg aria-hidden="true" />
				</Button>
			</>,
		);
		const [medium, small] = screen.getAllByRole('button').map((button) => button.className.split(' '));
		expect(medium).toContain('rounded-full');
		expect(small).toContain('rounded-full');
		expect(medium).toEqual(expect.arrayContaining(['px-[calc(var(--button-padding-x)+var(--tray))]', 'py-[calc(var(--button-padding-y)+var(--tray))]']));
		expect(small).toEqual(expect.arrayContaining(['px-[calc(var(--button-small-padding-x)+var(--tray))]', 'py-[calc(var(--button-small-padding-y)+var(--tray))]']));
	});

	it('fills primary with marigold and quiet with slate', () => {
		render(
			<>
				<Button>Schedule call</Button>
				<Button variant="quiet">Book a visit</Button>
			</>,
		);
		const [primary, quiet] = screen.getAllByRole('button').map((button) => button.className.split(' '));
		expect(primary).toEqual(expect.arrayContaining(['[--fill:var(--button-primary-fill,var(--color-primary))]', 'text-(color:--button-primary-text,var(--color-on-primary))']));
		expect(quiet).toEqual(expect.arrayContaining(['[--fill:var(--button-quiet-fill,var(--color-quiet))]', 'text-(color:--button-quiet-text,var(--color-on-quiet))']));
		expect(quiet).not.toContain('[--fill:var(--button-primary-fill,var(--color-primary))]');
	});

	it('adds a className’s text size beside its own text colour', () => {
		render(<Button className="text-body">Schedule call</Button>);
		expect(screen.getByRole('button').className).toContain('text-body');
		expect(screen.getByRole('button').className).toContain('text-(color:--button-primary-text,var(--color-on-primary))');
	});

	it('takes its weight from --button-font-weight, which a className sets', () => {
		render(<Button className="[--button-font-weight:var(--weight-regular)]">Schedule call</Button>);
		const classes = screen.getByRole('button').className.split(' ');
		expect(classes).toContain('[--button-font-weight:var(--weight-regular)]');
		expect(classes).toContain('font-(--button-font-weight)');
		expect(classes.filter((one) => one.startsWith('font-') && !one.startsWith('font-(family-name:'))).toEqual(['font-(--button-font-weight)']);
	});

	it('has nothing for axe to flag', async () => {
		const { container } = render(
			<>
				<Button>Schedule call</Button>
				<Button variant="secondary" shape="full" aria-label="Email Steve">
					<svg aria-hidden="true" />
				</Button>
			</>,
		);
		await expectAccessible(container);
	});
});
