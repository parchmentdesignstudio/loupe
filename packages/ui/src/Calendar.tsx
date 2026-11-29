import { type CalendarDate, DateFormatter } from '@internationalized/date';
import { Calendar as AriaCalendar, CalendarCell, CalendarGrid, CalendarGridBody, CalendarGridHeader, CalendarHeaderCell, type CalendarProps as AriaCalendarProps, type CalendarState, type DateValue, Text } from 'react-aria-components/Calendar';
import { useLocale } from 'react-aria-components/I18nProvider';
import { RangeCalendar as AriaRangeCalendar, type RangeCalendarProps as AriaRangeCalendarProps, type RangeCalendarState } from 'react-aria-components/RangeCalendar';
import { Button } from './Button.js';
import { field } from './Field.js';
import { ChevronLeft, ChevronRight } from './glyphs.js';
import { composeClassName, tv } from './tv.js';

// Months sit side by side, wrapping under each other where there isn't room. Each has its own heading, flanked by the
// previous button on the first and the next on the last, so two months read as one spread
export const calendar = tv({
	slots: {
		root: 'flex w-fit max-w-full flex-col gap-3 font-(family-name:--typeface-body) text-control text-ink data-[disabled]:text-muted',
		months: 'flex flex-wrap items-start gap-x-6 gap-y-4',
		month: 'flex flex-col gap-2',
		header: 'flex items-center gap-1',
		heading: 'min-w-0 flex-1 truncate text-center font-(--calendar-heading-font-weight)',
		// The width of a small square button, holding the place of a missing one so the headings line up
		spacer: 'size-7 shrink-0',
		grid: 'border-collapse [&_td]:p-0',
		weekday: 'size-8 pb-1 font-(family-name:--typeface-body) text-label font-(--weight-regular) text-muted',
	},
});

// A day is a 32px square. In a range, the cell carries the band, rounded where a week or the range begins or ends, and
// the mark inside it the number, the hover and the filled ends, so the band runs unbroken between them. With one month
// showing, the days of the months either side fill its first and last weeks, dimmed, so every week is whole, and it
// always shows six weeks, so it's the same height whichever month it turns to. Pressing one of those days chooses it
// and turns to its month, and a range that runs on into them keeps its band. With more than one month
// they stay hidden, as each would show twice, and the band rounds off at the month's ends. Today has a dot under its number. For data-show-focus
// on the calendar, the ring goes on the day focus would land on, the one React Aria gives tabindex 0
export const calendarDay = tv({
	slots: {
		cell: 'size-8 cursor-default font-(family-name:--typeface-body) text-control tabular-nums outline-0 [td:first-child_&]:rounded-s-(--calendar-day-radius) [td:last-child_&]:rounded-e-(--calendar-day-radius)',
		mark: 'relative flex size-full items-center justify-center rounded-(--calendar-day-radius) outline-offset-2 outline-ink transition-[background-color,color] duration-fast ease-standard forced-color-adjust-none motion-reduce:transition-none forced-colors:outline-[Highlight] [[data-show-focus]_[tabindex="0"]>&]:outline-2',
	},
	variants: {
		isHidden: {
			true: { cell: 'invisible' },
		},
		isBand: {
			true: { cell: 'bg-bleed/8 forced-colors:bg-[Highlight]/40' },
		},
		roundsStart: {
			true: { cell: 'rounded-s-(--calendar-day-radius)' },
		},
		roundsEnd: {
			true: { cell: 'rounded-e-(--calendar-day-radius)' },
		},
		isEnd: {
			true: { mark: 'bg-(--calendar-selected-fill,var(--color-ink)) font-(--weight-medium) text-(color:--calendar-selected-text,var(--color-paper)) forced-colors:bg-[Highlight] forced-colors:text-[HighlightText]' },
		},
		isToday: {
			true: { mark: 'after:absolute after:bottom-1 after:size-1 after:rounded-full after:bg-(--calendar-today,var(--color-accent))' },
		},
		isHovered: {
			true: '',
		},
		isPressed: {
			true: '',
		},
		isUnavailable: {
			true: { mark: 'text-muted line-through' },
		},
		isDisabled: {
			true: { mark: 'text-muted' },
		},
		isInvalid: {
			true: '',
		},
		isOutside: {
			true: '',
		},
		// A day of the month either side that a press chooses. React Aria has it disabled, as it's outside the month it
		// shows, so its hover and press are the pointer's own
		isChoosable: {
			true: '',
		},
		isFocusVisible: {
			false: { mark: 'outline-0' },
			true: { mark: 'outline-2' },
		},
	},
	compoundVariants: [
		{ isEnd: false, isHovered: true, class: { mark: 'bg-bleed/8' } },
		{ isEnd: false, isPressed: true, class: { mark: 'bg-bleed/12' } },
		{ isEnd: true, isHovered: true, class: { mark: 'bg-(--calendar-selected-fill,var(--color-ink))/88' } },
		{ isEnd: true, isToday: true, class: { mark: 'after:bg-(--calendar-selected-text,var(--color-paper))' } },
		{ isEnd: true, isInvalid: true, class: { mark: 'bg-danger' } },
		{ isChoosable: true, isEnd: false, class: { mark: 'hover:bg-bleed/8 active:bg-bleed/12' } },
		// A range's end among the days either side is filled too, so it's told from a band that runs on past the week, but
		// more quietly, as it's in another month
		{ isEnd: true, isOutside: true, class: { mark: 'bg-(--calendar-selected-fill,var(--color-ink))/70 font-(--weight-regular) text-(color:--calendar-selected-text,var(--color-paper))' } },
		{ isBand: true, isInvalid: true, class: { cell: 'bg-danger/12' } },
	],
});

const { root, months, month, header, heading, spacer, grid, weekday } = calendar();
const { error } = field();

// The month and year over each grid. React Aria reads the whole visible range out from a hidden heading of its own, so
// these are hidden from screen readers
function MonthHeading({ state, offset }: { state: CalendarState | RangeCalendarState; offset: number }) {
	const { locale } = useLocale();
	const start = state.visibleRange.start.add({ months: offset });
	const formatter = new DateFormatter(locale, { month: 'long', year: 'numeric', calendar: start.calendar.identifier, timeZone: state.timeZone });
	return (
		<span aria-hidden="true" className={heading()}>
			{formatter.format(start.toDate(state.timeZone))}
		</span>
	);
}

function Month({ state, offset, count, isRange }: { state: CalendarState | RangeCalendarState; offset: number; count: number; isRange: boolean }) {
	// The range as it stands, or as it's being dragged out, for the days either side that it runs on into
	const range = isRange ? (state as RangeCalendarState).highlightedRange : null;
	return (
		<div className={month()}>
			<div className={header()}>
				{offset === 0 ? (
					<Button slot="previous" variant="ghost" size="small" className="text-muted">
						<ChevronLeft className="size-4 shrink-0 fill-none stroke-current stroke-[1.5] rtl:rotate-180" />
					</Button>
				) : (
					<span className={spacer()} />
				)}
				<MonthHeading state={state} offset={offset} />
				{offset === count - 1 ? (
					<Button slot="next" variant="ghost" size="small" className="text-muted">
						<ChevronRight className="size-4 shrink-0 fill-none stroke-current stroke-[1.5] rtl:rotate-180" />
					</Button>
				) : (
					<span className={spacer()} />
				)}
			</div>
			<CalendarGrid offset={{ months: offset }} className={grid()}>
				<CalendarGridHeader>{(day) => <CalendarHeaderCell className={weekday()}>{day}</CalendarHeaderCell>}</CalendarGridHeader>
				<CalendarGridBody>{(date) => <Day date={date} isRange={isRange} range={range} showsOutside={count === 1} calendar={state} />}</CalendarGridBody>
			</CalendarGrid>
		</div>
	);
}

// Unavailable and disabled days don't answer to the pointer
const dayState = <S extends { isSelected: boolean; isSelectionStart: boolean; isSelectionEnd: boolean; isHovered: boolean; isPressed: boolean; isUnavailable: boolean; isDisabled: boolean; isOutsideMonth: boolean }>(state: S, isRange: boolean) => {
	const isInert = state.isUnavailable || state.isDisabled;
	return { ...state, isOutside: state.isOutsideMonth, isEnd: isRange ? state.isSelectionStart || state.isSelectionEnd : state.isSelected, isHovered: state.isHovered && !isInert, isPressed: state.isPressed && !isInert };
};

interface DayProps {
	date: CalendarDate;
	isRange: boolean;
	range: { start: CalendarDate; end: CalendarDate } | null;
	showsOutside: boolean;
	calendar: CalendarState | RangeCalendarState;
}

function Day({ date, isRange, range, showsOutside, calendar: calendarState }: DayProps) {
	// With the days either side hidden, the band rounds off at each end of the month, where the next day is hidden or in
	// the next grid. With them showing it runs on into them, and only rounds where the range itself begins or ends. The
	// ends of each week round off in the cell's own classes
	const isFirst = !showsOutside && date.day === 1;
	const isLast = !showsOutside && date.day === date.calendar.getDaysInMonth(date);
	const begins = range != null && date.compare(range.start) === 0;
	const ends = range != null && date.compare(range.end) === 0;
	const isWithin = range != null && date.compare(range.start) >= 0 && date.compare(range.end) <= 0;
	// A day of the month either side is chosen by a press, which also turns to its month, as moving past the month's
	// end with the arrow keys does. Not one outside the limits or unavailable, nor in a disabled calendar. A read-only
	// one turns to the month without choosing
	const canChoose = showsOutside && !calendarState.isDisabled && !calendarState.isInvalid(date) && !calendarState.isCellUnavailable(date);
	const choose = () => {
		if (!calendarState.isReadOnly) calendarState.selectDate(date);
		calendarState.setFocusedDate(date);
		calendarState.setFocused(true);
	};
	return (
		<CalendarCell
			date={date}
			className={(state) =>
				calendarDay({
					...dayState(state, isRange),
					isHidden: state.isOutsideMonth && !showsOutside,
					// A day of the month either side isn't selected, as it can't be chosen here, but the band still covers it
					isBand: isRange && (state.isSelected || (state.isOutsideMonth && showsOutside && isWithin)),
					roundsStart: isRange && (state.isSelectionStart || begins || isFirst),
					roundsEnd: isRange && (state.isSelectionEnd || ends || isLast),
				}).cell()
			}
		>
			{(state) => {
				const isChoosable = state.isOutsideMonth && canChoose;
				return (
					// oxlint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions -- Keyboard reaches outside-month days through CalendarCell's arrow keys
					<span className={calendarDay({ ...dayState(state, isRange), isChoosable }).mark()} onClick={isChoosable ? choose : undefined}>
						{state.formattedDate}
					</span>
				);
			}}
		</CalendarCell>
	);
}

// One month is always six weeks, the most a month can cover, with the weeks it doesn't need filled by the month after.
// A calendar, or the popover it's in, then keeps its height from month to month. Side by side, months show only their
// own weeks, as the days either side are hidden there and a sixth would be an empty row
const weeksFor = (count: number) => (count === 1 ? 6 : undefined);

/** Some of each month to show at once, as `{ months: 2 }` */
export type VisibleDuration = { months?: number };

export interface CalendarProps<T extends DateValue> extends Omit<AriaCalendarProps<T>, 'visibleDuration'> {
	/** How many months show side by side, as `{ months: 2 }`. The arrows move one page of them at a time unless pageBehavior is single */
	visibleDuration?: VisibleDuration;
	/** Shown under the calendar when it's invalid, such as when the value is outside minValue and maxValue */
	errorMessage?: string;
}

/**
 * A month of days to pick one from, with buttons for the months either side. Today has a dot under it. Dates
 * outside minValue and maxValue are dimmed, and those isDateUnavailable returns true for are struck through. With one
 * month showing, the days of the months either side fill its first and last weeks, dimmed, and pressing one chooses it
 * and turns to its month. One month is always six weeks tall
 */
export function Calendar<T extends DateValue>({ errorMessage, visibleDuration, ...props }: CalendarProps<T>) {
	const count = visibleDuration?.months ?? 1;
	return (
		<AriaCalendar {...props} visibleDuration={{ months: count }} weeksInMonth={props.weeksInMonth ?? weeksFor(count)} className={composeClassName(props.className, root())}>
			{({ state, isInvalid }) => (
				<>
					<div className={months()}>
						{Array.from({ length: count }, (_, offset) => (
							<Month key={offset} state={state} offset={offset} count={count} isRange={false} />
						))}
					</div>
					{isInvalid && errorMessage && (
						<Text slot="errorMessage" className={error()}>
							{errorMessage}
						</Text>
					)}
				</>
			)}
		</AriaCalendar>
	);
}

export interface RangeCalendarProps<T extends DateValue> extends Omit<AriaRangeCalendarProps<T>, 'visibleDuration'> {
	/** How many months show side by side, as `{ months: 2 }`, so a range can cross from one to the next */
	visibleDuration?: VisibleDuration;
	/** Shown under the calendar when it's invalid, such as when the range is outside minValue and maxValue */
	errorMessage?: string;
}

/**
 * A range of days, picked by choosing its first and last. The days between fill in as a band as you move to the
 * end. A range can't cross a date isDateUnavailable returns true for, unless allowsNonContiguousRanges is set
 */
export function RangeCalendar<T extends DateValue>({ errorMessage, visibleDuration, ...props }: RangeCalendarProps<T>) {
	const count = visibleDuration?.months ?? 1;
	return (
		<AriaRangeCalendar {...props} visibleDuration={{ months: count }} weeksInMonth={props.weeksInMonth ?? weeksFor(count)} className={composeClassName(props.className, root())}>
			{({ state, isInvalid }) => (
				<>
					<div className={months()}>
						{Array.from({ length: count }, (_, offset) => (
							<Month key={offset} state={state} offset={offset} count={count} isRange />
						))}
					</div>
					{isInvalid && errorMessage && (
						<Text slot="errorMessage" className={error()}>
							{errorMessage}
						</Text>
					)}
				</>
			)}
		</AriaRangeCalendar>
	);
}
