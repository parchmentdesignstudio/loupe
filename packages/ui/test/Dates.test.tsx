import { CalendarDate, getDayOfWeek, isWeekend, parseDate } from '@internationalized/date';
import { render, screen, within } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import type { ReactNode } from 'react';
import { I18nProvider } from 'react-aria-components/I18nProvider';
import { describe, expect, it, vi } from 'vitest';
import { Calendar, RangeCalendar } from '../src/Calendar.js';
import { DateField, TimeField } from '../src/DateField.js';
import { DatePicker, DateRangePicker } from '../src/DatePicker.js';
import { expectAccessible } from './accessible.js';

// In the UK, so dates read day first whatever the machine's locale
const british = (children: ReactNode) => render(<I18nProvider locale="en-GB">{children}</I18nProvider>);

// A day's cell in the calendar, by its number, leaving out the days of the months either side
const day = (grid: HTMLElement, number: number) => within(grid).getAllByRole('button').find((cell) => cell.textContent === String(number) && !cell.hasAttribute('data-outside-month'))!;

describe('DateField', () => {
	it('sets its value as each segment is typed', async () => {
		const user = userEvent.setup();
		const onChange = vi.fn();
		british(<DateField label="Deadline" onChange={onChange} />);
		const [dayPart, month, year] = screen.getAllByRole('spinbutton');
		expect(dayPart.getAttribute('aria-label')).toMatch(/day/i);
		await user.click(dayPart);
		await user.keyboard('25062026');
		expect(onChange).toHaveBeenLastCalledWith(new CalendarDate(2026, 6, 25));
		expect(month.textContent).toBe('06');
		expect(year.textContent).toBe('2026');
	});

	it('shows its error to screen readers', () => {
		british(<DateField label="Deadline" isInvalid errorMessage="Pick a weekday" />);
		expect(screen.getByText('Pick a weekday')).toBeTruthy();
	});
});

describe('TimeField', () => {
	it('takes a time on a 24 hour clock', async () => {
		const user = userEvent.setup();
		const onChange = vi.fn();
		british(<TimeField label="Start" onChange={onChange} />);
		await user.click(screen.getAllByRole('spinbutton')[0]);
		await user.keyboard('0930');
		expect(onChange).toHaveBeenLastCalledWith(expect.objectContaining({ hour: 9, minute: 30 }));
	});
});

describe('DatePicker', () => {
	it('opens a calendar, and choosing a day sets it', async () => {
		const user = userEvent.setup();
		const onChange = vi.fn();
		british(<DatePicker label="Deadline" defaultValue={parseDate('2026-06-03')} onChange={onChange} />);
		await user.click(screen.getByRole('button', { name: /Calendar/ }));
		const dialog = await screen.findByRole('dialog');
		await user.click(day(within(dialog).getByRole('grid'), 15));
		expect(onChange).toHaveBeenLastCalledWith(new CalendarDate(2026, 6, 15));
		expect(screen.queryByRole('dialog')).toBeNull();
	});

	it('shows a time field under the calendar when it takes a time', async () => {
		const user = userEvent.setup();
		british(<DatePicker label="Call" granularity="minute" />);
		await user.click(screen.getByRole('button', { name: /Calendar/ }));
		const dialog = await screen.findByRole('dialog');
		expect(within(dialog).getByText('Time')).toBeTruthy();
	});
});

describe('RangeCalendar', () => {
	it('picks a range with its first and last day', async () => {
		const user = userEvent.setup();
		const onChange = vi.fn();
		british(<RangeCalendar aria-label="Trip" defaultFocusedValue={parseDate('2026-06-01')} onChange={onChange} />);
		const grid = screen.getByRole('grid');
		await user.click(day(grid, 10));
		await user.click(day(grid, 14));
		expect(onChange).toHaveBeenLastCalledWith({ start: new CalendarDate(2026, 6, 10), end: new CalendarDate(2026, 6, 14) });
		expect(day(grid, 12).getAttribute('data-selected')).toBe('true');
	});

	it('picks a range from the date range picker', async () => {
		const user = userEvent.setup();
		const onChange = vi.fn();
		british(<DateRangePicker label="Trip" visibleDuration={{ months: 1 }} defaultValue={{ start: parseDate('2026-06-01'), end: parseDate('2026-06-02') }} onChange={onChange} />);
		await user.click(screen.getByRole('button', { name: /Calendar/ }));
		const grid = within(await screen.findByRole('dialog')).getByRole('grid');
		await user.click(day(grid, 8));
		await user.click(day(grid, 19));
		expect(onChange).toHaveBeenLastCalledWith({ start: new CalendarDate(2026, 6, 8), end: new CalendarDate(2026, 6, 19) });
	});
});

describe('Calendar', () => {
	it('won’t choose an unavailable day', async () => {
		const user = userEvent.setup();
		const onChange = vi.fn();
		british(<Calendar aria-label="Delivery" defaultFocusedValue={parseDate('2026-06-01')} isDateUnavailable={(date) => isWeekend(date, 'en-GB')} onChange={onChange} />);
		const grid = screen.getByRole('grid');
		// 6 June 2026 is a Saturday
		expect(getDayOfWeek(parseDate('2026-06-06'), 'en-GB')).toBe(5);
		await user.click(day(grid, 6));
		expect(onChange).not.toHaveBeenCalled();
		await user.click(day(grid, 8));
		expect(onChange).toHaveBeenLastCalledWith(new CalendarDate(2026, 6, 8));
	});

	it('won’t choose a day outside its limits', async () => {
		const user = userEvent.setup();
		const onChange = vi.fn();
		british(<Calendar aria-label="Delivery" defaultFocusedValue={parseDate('2026-06-10')} minValue={parseDate('2026-06-05')} onChange={onChange} />);
		await user.click(day(screen.getByRole('grid'), 2));
		expect(onChange).not.toHaveBeenCalled();
	});
});

const outside = (grid: HTMLElement) => within(grid).getAllByRole('button').filter((cell) => cell.hasAttribute('data-outside-month'));

describe('The days either side of a month', () => {

	it('fill a month out to six weeks, whatever it needs itself', () => {
		// February 2027 is four whole weeks, from a Monday to a Sunday, so two weeks of March follow it
		british(<Calendar aria-label="Delivery" defaultFocusedValue={parseDate('2027-02-10')} />);
		const grid = screen.getByRole('grid');
		// The weekdays' row is hidden from screen readers, so these are the weeks
		expect(within(grid).getAllByRole('row').length).toBe(6);
		expect(outside(grid).map((cell) => cell.textContent)).toEqual(['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '13', '14']);
	});

	it('leave months side by side at their own weeks', () => {
		british(<Calendar aria-label="Delivery" defaultFocusedValue={parseDate('2027-02-10')} visibleDuration={{ months: 2 }} />);
		const [february] = screen.getAllByRole('grid');
		expect(within(february).getAllByRole('row').length).toBe(4);
	});

	it('show beside one month', () => {
		// November 2026 begins on a Sunday and ends on a Monday, so six days of October lead it and six of December follow
		british(<Calendar aria-label="Delivery" defaultFocusedValue={parseDate('2026-11-14')} />);
		const days = outside(screen.getByRole('grid'));
		expect(days.map((cell) => cell.textContent)).toEqual(['26', '27', '28', '29', '30', '31', '1', '2', '3', '4', '5', '6']);
		expect(days.every((cell) => !cell.className.includes('invisible'))).toBe(true);
	});

	it('are chosen by a press, which turns to their month', async () => {
		const user = userEvent.setup();
		const onChange = vi.fn();
		british(<Calendar aria-label="Delivery" defaultFocusedValue={parseDate('2026-11-14')} onChange={onChange} />);
		// 3 December, among the days after November
		await user.click(within(outside(screen.getByRole('grid'))[8]).getByText('3'));
		expect(onChange).toHaveBeenLastCalledWith(new CalendarDate(2026, 12, 3));
		expect(screen.getByRole('grid').getAttribute('aria-label')).toMatch(/December 2026/);
		expect(day(screen.getByRole('grid'), 3).hasAttribute('data-selected')).toBe(true);
	});

	it('aren’t chosen outside the limits, or where they’re unavailable', async () => {
		const user = userEvent.setup();
		const onChange = vi.fn();
		british(<Calendar aria-label="Delivery" defaultFocusedValue={parseDate('2026-11-14')} maxValue={parseDate('2026-12-02')} isDateUnavailable={(date) => date.day === 1} onChange={onChange} />);
		const days = outside(screen.getByRole('grid'));
		await user.click(within(days[6]).getByText('1'));
		await user.click(within(days[8]).getByText('3'));
		expect(onChange).not.toHaveBeenCalled();
		await user.click(within(days[7]).getByText('2'));
		expect(onChange).toHaveBeenLastCalledWith(new CalendarDate(2026, 12, 2));
	});

	it('turn to their month without choosing, in a read-only calendar', async () => {
		const user = userEvent.setup();
		const onChange = vi.fn();
		british(<Calendar aria-label="Delivery" defaultFocusedValue={parseDate('2026-11-14')} isReadOnly onChange={onChange} />);
		await user.click(within(outside(screen.getByRole('grid'))[8]).getByText('3'));
		expect(onChange).not.toHaveBeenCalled();
		expect(screen.getByRole('grid').getAttribute('aria-label')).toMatch(/December 2026/);
	});

	it('begin a range from the month before', async () => {
		const user = userEvent.setup();
		const onChange = vi.fn();
		british(<RangeCalendar aria-label="Away" defaultFocusedValue={parseDate('2026-11-14')} onChange={onChange} />);
		// 28 October, then 1 November once the calendar has turned to October, where it's the one day after
		await user.click(within(outside(screen.getByRole('grid'))[2]).getByText('28'));
		expect(screen.getByRole('grid').getAttribute('aria-label')).toMatch(/October 2026/);
		await user.click(within(outside(screen.getByRole('grid')).find((cell) => cell.textContent === '1')!).getByText('1'));
		expect(onChange).toHaveBeenLastCalledWith({ start: new CalendarDate(2026, 10, 28), end: new CalendarDate(2026, 11, 1) });
	});

	it('are hidden between two months, as each would show twice', () => {
		british(<Calendar aria-label="Delivery" defaultFocusedValue={parseDate('2026-11-14')} visibleDuration={{ months: 2 }} />);
		const [november] = screen.getAllByRole('grid');
		expect(outside(november).every((cell) => cell.className.includes('invisible'))).toBe(true);
	});

	it('carry the band of a range that runs on into them', () => {
		british(<RangeCalendar aria-label="Away" defaultValue={{ start: parseDate('2026-11-24'), end: parseDate('2026-12-03') }} defaultFocusedValue={parseDate('2026-11-24')} />);
		const days = outside(screen.getByRole('grid'));
		const banded = days.filter((cell) => cell.className.includes('bg-bleed/8')).map((cell) => cell.textContent);
		expect(banded).toEqual(['1', '2', '3']);
	});
});

describe('Dates', () => {
	it('have nothing for axe to flag', async () => {
		const { container } = british(
			<>
				<DateField label="Deadline" description="When the brief is due" isRequired />
				<TimeField label="Start" />
				<DatePicker label="Launch" />
				<DateRangePicker label="Trip" />
				<Calendar aria-label="Delivery" defaultValue={parseDate('2026-06-10')} />
				<RangeCalendar aria-label="Trip" defaultValue={{ start: parseDate('2026-06-10'), end: parseDate('2026-06-14') }} />
			</>,
		);
		await expectAccessible(container);
	});
});
