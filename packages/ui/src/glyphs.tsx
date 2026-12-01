// The small marks inside controls, drawn here so the package needs nothing else. Each is
// hidden from screen readers, as the control around it carries the meaning
const glyph = 'size-4 shrink-0 fill-none stroke-current stroke-[1.5]';

export const Check = ({ className = glyph }: { className?: string }) => (
	<svg aria-hidden="true" viewBox="0 0 16 16" className={className}>
		<path d="m3.5 8.5 3 3 6-7" strokeLinecap="round" strokeLinejoin="round" />
	</svg>
);

export const Dash = ({ className = glyph }: { className?: string }) => (
	<svg aria-hidden="true" viewBox="0 0 16 16" className={className}>
		<path d="M4 8h8" strokeLinecap="round" />
	</svg>
);

export const Plus = ({ className = glyph }: { className?: string }) => (
	<svg aria-hidden="true" viewBox="0 0 16 16" className={className}>
		<path d="M8 4v8M4 8h8" strokeLinecap="round" />
	</svg>
);

export const ChevronDown = ({ className = glyph }: { className?: string }) => (
	<svg aria-hidden="true" viewBox="0 0 16 16" className={className}>
		<path d="m4 6 4 4 4-4" strokeLinecap="round" strokeLinejoin="round" />
	</svg>
);

// From the icons package, as solid/16/house
export const House = ({ className = 'size-4 shrink-0 fill-current' }: { className?: string }) => (
	<svg aria-hidden="true" viewBox="0 0 16 16" className={className}>
		<path fillRule="evenodd" d="M13 1.25a1 1 0 0 1 1 1v3.142l-4-3.43V1.5a.25.25 0 0 1 .193-.243l.057-.007zm2 6.002v1.5h-1.5v5a1 1 0 0 1-1 1H11a1 1 0 0 1-1-1v-4H6v4a1 1 0 0 1-1 1H3.5a1 1 0 0 1-1-1v-5H1V7.25l6.35-5.442a1 1 0 0 1 1.3 0z" />
	</svg>
);

// From the icons package, as solid/16/arrowtriangle-down
export const TriangleDown = ({ className = 'size-4 shrink-0 fill-current' }: { className?: string }) => (
	<svg aria-hidden="true" viewBox="0 0 16 16" className={className}>
		<path d="M11.066 6H4.934a.5.5 0 0 0-.416.777l3.065 4.599a.5.5 0 0 0 .832 0l3.067-4.599A.5.5 0 0 0 11.066 6" />
	</svg>
);

// From the icons package, as solid/16/arrow-turn-down-right
export const ArrowTurnDownRight = ({ className = 'size-4 shrink-0 fill-current' }: { className?: string }) => (
	<svg aria-hidden="true" viewBox="0 0 16 16" className={className}>
		<rect width="1.5" height="7" x="2.75" y="2" rx=".5" />
		<path d="M5.5 11.25A2.75 2.75 0 0 1 2.75 8.5h1.5c0 .69.56 1.25 1.25 1.25z" />
		<rect width="8.45" height="1.5" x="5" y="9.75" rx=".5" />
		<path d="m10.397 13.682-.354-.354a.5.5 0 0 1 0-.707l2.122-2.121-2.122-2.121a.5.5 0 0 1 0-.707l.354-.354a.5.5 0 0 1 .707 0l2.829 2.828a.5.5 0 0 1 0 .708l-2.829 2.828a.5.5 0 0 1-.707 0" />
	</svg>
);

// The first two of the loops Scribble's pen writes, still, at a glyph's 16px
export const ScribbleGlyph = ({ className = glyph }: { className?: string }) => (
	<svg aria-hidden="true" viewBox="0 0 16 16" className={className}>
		<path d="M1.5 13c3 0 6-9 3.5-9s-2 9 1.5 9c4 0 6-6 3.5-6s-2.5 6 2 6c1.2 0 2-.6 2.5-1.5" strokeLinecap="round" strokeLinejoin="round" />
	</svg>
);

export const ChevronRight = ({ className = glyph }: { className?: string }) => (
	<svg aria-hidden="true" viewBox="0 0 16 16" className={className}>
		<path d="m6 4 4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
	</svg>
);

// From the icons package, as line/16/arrow-up-right, with its 2px stroke
export const ArrowUpRight = ({ className = 'size-4 shrink-0 fill-none stroke-current stroke-2' }: { className?: string }) => (
	<svg aria-hidden="true" viewBox="0 0 16 16" className={className}>
		<path d="m4 12 8-8M6 4h6v6" strokeLinecap="round" strokeLinejoin="round" />
	</svg>
);

export const Cross = ({ className = glyph }: { className?: string }) => (
	<svg aria-hidden="true" viewBox="0 0 16 16" className={className}>
		<path d="m4.5 4.5 7 7m0-7-7 7" strokeLinecap="round" />
	</svg>
);

// Filled dots rather than strokes, so they read at 16px
export const Ellipsis = ({ className = 'size-4 shrink-0 fill-current' }: { className?: string }) => (
	<svg aria-hidden="true" viewBox="0 0 16 16" className={className}>
		<circle cx="3.5" cy="8" r="1.25" />
		<circle cx="8" cy="8" r="1.25" />
		<circle cx="12.5" cy="8" r="1.25" />
	</svg>
);

export const MagnifyingGlass = ({ className = glyph }: { className?: string }) => (
	<svg aria-hidden="true" viewBox="0 0 16 16" className={className}>
		<circle cx="7" cy="7" r="4.25" />
		<path d="m10 10 3 3" strokeLinecap="round" />
	</svg>
);

export const ChevronLeft = ({ className = glyph }: { className?: string }) => (
	<svg aria-hidden="true" viewBox="0 0 16 16" className={className}>
		<path d="m10 4-4 4 4 4" strokeLinecap="round" strokeLinejoin="round" />
	</svg>
);

export const CalendarGlyph = ({ className = glyph }: { className?: string }) => (
	<svg aria-hidden="true" viewBox="0 0 16 16" className={className}>
		<rect x="2.75" y="3.75" width="10.5" height="9.5" rx="2" />
		<path d="M2.75 7h10.5M5.5 2.25v2.5m5-2.5v2.5" strokeLinecap="round" />
	</svg>
);

// An alert's tones. The dots are filled, as in Ellipsis, so they hold up beside a 1.5px stroke
export const InfoGlyph = ({ className = glyph }: { className?: string }) => (
	<svg aria-hidden="true" viewBox="0 0 16 16" className={className}>
		<circle cx="8" cy="8" r="6.25" />
		<path d="M8 7.5v3.25" strokeLinecap="round" />
		<circle cx="8" cy="5.25" r=".875" className="fill-current stroke-0" />
	</svg>
);

export const SuccessGlyph = ({ className = glyph }: { className?: string }) => (
	<svg aria-hidden="true" viewBox="0 0 16 16" className={className}>
		<circle cx="8" cy="8" r="6.25" />
		<path d="m5.5 8.25 1.75 1.75 3.25-3.75" strokeLinecap="round" strokeLinejoin="round" />
	</svg>
);

export const WarningGlyph = ({ className = glyph }: { className?: string }) => (
	<svg aria-hidden="true" viewBox="0 0 16 16" className={className}>
		<path d="M6.7 2.98a1.5 1.5 0 0 1 2.6 0l4.94 8.77A1.5 1.5 0 0 1 12.94 14H3.06a1.5 1.5 0 0 1-1.3-2.25z" strokeLinejoin="round" />
		<path d="M8 6.5v3" strokeLinecap="round" />
		<circle cx="8" cy="11.5" r=".875" className="fill-current stroke-0" />
	</svg>
);

export const DangerGlyph = ({ className = glyph }: { className?: string }) => (
	<svg aria-hidden="true" viewBox="0 0 16 16" className={className}>
		<circle cx="8" cy="8" r="6.25" />
		<path d="M8 4.75v3.75" strokeLinecap="round" />
		<circle cx="8" cy="10.75" r=".875" className="fill-current stroke-0" />
	</svg>
);
