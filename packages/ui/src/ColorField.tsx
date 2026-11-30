import { type ClipboardEvent, type KeyboardEvent as ReactKeyboardEvent, type Ref, useEffect, useMemo, useRef, useState } from 'react';
import { ColorField as AriaColorField, ColorFieldContext, type ColorFieldProps as AriaColorFieldProps, type Color, Input, parseColor } from 'react-aria-components/ColorField';
import { Group } from 'react-aria-components/Group';
import { useLocale } from 'react-aria-components/I18nProvider';
import { NumberField as AriaNumberField } from 'react-aria-components/NumberField';
import { useContextProps } from 'react-aria-components/slots';
import { TextField as AriaTextField, type TextFieldProps as AriaTextFieldProps } from 'react-aria-components/TextField';
import { boxField, boxLabel, Description, FieldError, type FieldTextProps, type FieldVariant, Label, type Size } from './Field.js';
import { numberField } from './NumberField.js';
import { formatOklch, fromOklch, type Oklch, parseAnyColor } from './parseAnyColor.js';
import { Swatch } from './Swatch.js';
import { textFieldInput } from './TextField.js';
import { composeClassName } from './tv.js';

export interface ColorFieldProps extends Omit<AriaColorFieldProps, 'onChange' | 'className' | 'style' | 'render'>, FieldTextProps {
	/** Called with the colour in sRGB, for React Aria's other colour components, and exactly as oklch CSS, such as
	 * oklch(65.3% 0.1934 40.25 / 0.6), which keeps a colour outside sRGB that the Color can't */
	onChange?: (color: Color | null, oklch: string | null) => void;
	/** Shown as oklch, the default, which holds any colour exactly, or as hex */
	format?: 'oklch' | 'hex';
	placeholder?: string;
	/** Shows the opacity beside the colour, as a percentage to type or step with the arrow keys. On by default. Without
	 * it, the text shows the opacity, so a colour typed without one is opaque. A field given a channel types only that
	 * channel, so it has none */
	hasOpacity?: boolean;
	/** Raised, white with a lift, by default. Filled is flat and grey, for a dense panel of settings */
	variant?: FieldVariant;
	/** 32px tall, or 28px when small, as a button is */
	size?: Size;
	// A field without a channel is a text field, so these are given its state rather than a ColorField's
	className?: AriaTextFieldProps['className'];
	style?: AriaTextFieldProps['style'];
	render?: AriaTextFieldProps['render'];
	ref?: Ref<HTMLDivElement>;
}

/**
 * A colour, which takes any CSS colour pasted or typed into it, such as oklch(), rgb(), a name or hex, and shows it as
 * oklch once it's committed, on Enter, on leaving the field or straight away when pasted. It keeps a colour outside sRGB
 * exactly, though React Aria's Color, and so a picker's area and slider, hold the nearest sRGB. A swatch of it sits
 * before the text, as a picker's does, and its opacity after, so a pasted colour with an alpha sets it, and one without
 * keeps it. Given a channel, it types that one channel as a number
 */
export function ColorField(props: ColorFieldProps) {
	return props.channel ? <ChannelField {...props} /> : <AnyColorField {...props} />;
}

function ChannelField({ label, description, errorMessage, placeholder, hasOpacity: _hasOpacity, format: _format, variant, size, onChange, ...props }: ColorFieldProps) {
	return (
		<AriaColorField {...props} onChange={(color) => onChange?.(color, oklchString(color))} className={composeClassName(props.className, boxField)}>
			{label && <Label className={boxLabel}>{label}</Label>}
			<Input placeholder={placeholder} className={textFieldInput({ variant, size })} />
			{description && <Description>{description}</Description>}
			<FieldError>{errorMessage}</FieldError>
		</AriaColorField>
	);
}

// The opacity's format, which its box is sized to at 100%, the widest it gets
const percent: Intl.NumberFormatOptions = { style: 'percent' };

function AnyColorField({ ref: givenRef, ...given }: ColorFieldProps) {
	// Inside a ColorPicker, its colour and setter arrive through React Aria's context, as they do for its own field
	const [props, ref] = useContextProps(given, givenRef, ColorFieldContext);
	const {
		label,
		description,
		errorMessage,
		placeholder,
		hasOpacity = true,
		format = 'oklch',
		variant,
		size = 'medium',
		value,
		defaultValue,
		onChange,
		name,
		form,
		validate,
		onBlur,
		onKeyDown,
		className,
		children: _children,
		channel: _channel,
		colorSpace: _colorSpace,
		isWheelDisabled: _isWheelDisabled,
		slot: _slot,
		...rest
	} = props;
	const input = useRef<HTMLInputElement>(null);
	const opacityInput = useRef<HTMLInputElement>(null);
	const [own, setOwn] = useState<Entry>(() => toEntry(defaultValue));
	const entry = value === undefined ? own : toEntry(value);
	const color = entry.color;
	// The exact colour last set here, kept while the Color given back is its nearest sRGB, as a picker's is
	const [kept, setKept] = useState<Oklch | null>(null);
	const exact = color ? (entry.exact ?? (kept && sameColor(kept, color) ? kept : oklchOf(color))) : null;
	const alpha = color?.getChannelValue('alpha') ?? 1;
	const [draft, setDraft] = useState<string | null>(null);

	const set = (next: Color | null, nextExact: Oklch | null) => {
		if (value === undefined) setOwn({ color: next, exact: nextExact });
		setKept(nextExact);
		const css = next && nextExact ? formatOklch(nextExact, next.getChannelValue('alpha')) : null;
		const current = color && exact ? formatOklch(exact, alpha) : null;
		if (css !== current || next?.toString('hexa') !== color?.toString('hexa')) onChange?.(next, css);
	};

	// What was typed or pasted becomes the colour if it is one. Otherwise the field goes back to the colour it had
	const commit = (text: string | null = draft) => {
		setDraft(null);
		if (text === null) return;
		const parsed = parseAnyColor(text);
		if (text.trim() === '') set(null, null);
		else if (parsed) {
			const nextAlpha = parsed.hasAlpha || !color || !hasOpacity ? parsed.alpha : alpha;
			set(parsed.color.toFormat(color?.getColorSpace() ?? 'rgb').withChannelValue('alpha', nextAlpha), parsed.oklch);
		}
		// React Aria shows the field's validation once its input says it changed, which a paste or Enter doesn't, so it's
		// said here. It doesn't bubble, so it reaches React Aria's own listener and nothing else
		input.current?.dispatchEvent(new Event('change'));
	};

	// A form's reset puts the colour back as it started, as React Aria's own fields do. The text and opacity inside reset
	// themselves to what they first showed, so what they set is ignored until it's over
	const [start] = useState(() => (value === undefined ? defaultValue : value));
	const isResetting = useRef(false);
	useEffect(() => {
		const owner = input.current?.form;
		if (!owner) return;
		// The document, or the shadow root when there is one, as a reset doesn't leave it
		const root = owner.getRootNode();
		const reset = (event: Event) => {
			if (event.target !== owner) return;
			isResetting.current = true;
			setTimeout(() => {
				isResetting.current = false;
			});
			const first = toEntry(start);
			setDraft(null);
			set(first.color, first.color && (first.exact ?? oklchOf(first.color)));
		};
		// Caught on its way down to the form, so it's ahead of the text and opacity fields' own
		root.addEventListener('reset', reset, true);
		return () => root.removeEventListener('reset', reset, true);
	});

	// Without its own opacity, the text carries it
	const shown = !color || !exact ? '' : format === 'hex' ? color.toString(!hasOpacity && alpha < 1 ? 'hexa' : 'hex') : formatOklch(exact, hasOpacity ? 1 : alpha);
	// The colour exactly, with its opacity, as the swatch shows it and a form submits it
	const css = color && exact ? formatOklch(exact, alpha) : null;

	// React Aria stops a key here unless it's let through, so only Escape over an edit stays, to undo it rather than close a popover
	const keyDown: NonNullable<AriaTextFieldProps['onKeyDown']> = (event) => {
		if (event.key === 'Enter') commit();
		if (event.key === 'Escape' && draft !== null) setDraft(null);
		else event.continuePropagation();
		onKeyDown?.(event);
	};

	// A paste over the whole value, or into an empty field, commits at once when it's a colour. A read-only field still
	// takes a paste, as does a disabled one clicked into, so it's left alone there, as it is when the caller's handler
	// prevented it
	const onPaste = (event: ClipboardEvent<HTMLInputElement>) => {
		if (event.defaultPrevented || props.isReadOnly || props.isDisabled) return;
		const target = event.currentTarget;
		const text = event.clipboardData.getData('text');
		const isWhole = target.value === '' || (target.selectionStart === 0 && target.selectionEnd === target.value.length);
		if (!isWhole || !parseAnyColor(text)) return;
		event.preventDefault();
		commit(text);
	};

	// The divider sits 8px from the opacity at its widest, as it does from the colour, and the opacity keeps the field's
	// padding at its end
	const opacity = ['ps-2 text-end', size === 'small' ? 'pe-(--field-small-padding-x)' : 'pe-(--field-padding-x)'];
	const { locale } = useLocale();
	const widest = useMemo(() => new Intl.NumberFormat(locale, percent).format(1), [locale]);
	// The swatch sits as far in from the edge as from the top, and as far again from the colour, as a picker's does
	const inset = size === 'small' ? '[--inset:--spacing(1.5)]' : '[--inset:--spacing(2)]';
	// The colour keeps 8px from the divider or, without an opacity, the field's padding from its end
	const far = hasOpacity ? '[--far:--spacing(2)]' : size === 'small' ? '[--far:var(--field-small-padding-x)]' : '[--far:var(--field-padding-x)]';
	// The colour's written left to right whichever way the field runs, as CSS is. Right to left it's set to the right, by
	// the swatch, so its gaps swap sides. The one where it starts is an indent, not padding, so a long colour scrolled
	// along as it's typed fades out there rather than being cut off short of it. The caret rarely sits in the fade, as a
	// browser brings one that goes out of view back well inside
	const behind = [
		far,
		'[--lead:var(--inset)] [--trail:var(--far)] rtl:[--lead:var(--far)] rtl:[--trail:var(--inset)] rtl:text-right',
		'indent-(--lead) pe-(--trail) [mask-image:linear-gradient(to_right,transparent,black_var(--lead))]',
	];

	return (
		<AriaTextField
			{...rest}
			ref={ref}
			name={name}
			form={form}
			value={draft ?? shown}
			onChange={(text) => {
				if (!isResetting.current) setDraft(text);
			}}
			validate={validate && (() => validate(color))}
			onBlur={(event) => {
				commit();
				onBlur?.(event);
			}}
			onKeyDown={keyDown}
			className={composeClassName(className, boxField)}
		>
			{({ isInvalid, isDisabled }) => {
				// A number field's box and text, with no steppers, and the swatch's inset in place of the field's padding
				const slots = numberField({ variant, size, hasSteppers: false, lead: 'none' });
				return (
					<>
						{label && <Label className={boxLabel}>{label}</Label>}
						<Group isDisabled={isDisabled} isInvalid={isInvalid} className={slots.group({ className: ['ps-(--inset)', inset] })}>
							<Swatch color={css ?? undefined} size="field" />
							{/* The name is the TextField's, for React Aria to find a form's errors by. The hidden input below submits
							    the colour with its opacity, so the text, without it, isn't submitted beside it */}
							<Input ref={input} dir="ltr" name={name ? '' : undefined} placeholder={placeholder} spellCheck={false} autoComplete="off" onPaste={onPaste} onKeyDown={(event) => cross(event, opacityInput.current, 'end')} className={slots.input({ className: ['truncate', behind] })} />
							{hasOpacity && <span className="h-4 shrink-0 border-s border-bleed/8" />}
							{hasOpacity && (
								<AriaNumberField
									aria-label="Opacity"
									value={color ? color.getChannelValue('alpha') : Number.NaN}
									onChange={(next) => {
										if (!isResetting.current && color && !Number.isNaN(next)) set(color.withChannelValue('alpha', next), exact);
									}}
									minValue={0}
									maxValue={1}
									step={0.01}
									formatOptions={percent}
									isDisabled={isDisabled || !color}
									isReadOnly={props.isReadOnly}
									className="contents"
								>
									{/* Always as wide as 100%, from a hidden copy the input covers, so the divider stays put whatever the opacity */}
									<span className="relative flex-none">
										<span aria-hidden className={slots.input({ className: ['invisible block whitespace-pre', opacity] })}>
											{widest}
										</span>
										<Input ref={opacityInput} onKeyDown={(event) => cross(event, input.current, 'start')} className={slots.input({ className: ['absolute inset-0 size-full', opacity] })} />
									</span>
								</AriaNumberField>
							)}
						</Group>
						{name && <input type="hidden" name={name} form={form} disabled={isDisabled} value={color && css ? (format === 'hex' ? color.toString('hexa') : css) : ''} />}
						{description && <Description>{description}</Description>}
						<FieldError>{errorMessage}</FieldError>
					</>
				);
			}}
		</AriaTextField>
	);
}

// An arrow at the very edge of the colour toward its opacity goes on into it, and back again from the opacity's edge
// toward the colour, as between a date's parts, since the two read as one field. Only from a caret at that edge, so a
// selection collapses first, and not with a modifier, which moves by word or selects, or as a held key repeats, so
// holding it to reach the edge stops there. Nor while an input method composes, which moves through its choices with
// them. On the inputs themselves, after React Aria's own handlers, as a NumberField's are shortcuts
function cross(event: ReactKeyboardEvent<HTMLInputElement>, to: HTMLInputElement | null, toward: 'start' | 'end') {
	const from = event.currentTarget;
	const right = event.key === 'ArrowRight';
	if ((!right && event.key !== 'ArrowLeft') || event.defaultPrevented || event.repeat || event.nativeEvent.isComposing || event.shiftKey || event.altKey || event.metaKey || event.ctrlKey) return;
	// Which side that is follows the way the field runs, read from around the input, as the colour itself is always left
	// to right
	const toRight = (toward === 'end') !== (getComputedStyle(from.parentElement ?? from).direction === 'rtl');
	const at = edge(from, right);
	if (right !== toRight || !to || to.disabled || from.selectionStart !== at || from.selectionEnd !== at) return;
	event.preventDefault();
	event.stopPropagation();
	to.focus();
	const caret = edge(to, !right);
	to.setSelectionRange(caret, caret);
}

// The caret at an input's right edge, or its left. Right to left, an arrow takes its start as the right edge and its end
// as the left, even when its digits show left to right, as an opacity's do
function edge(input: HTMLInputElement, right: boolean) {
	return right === (getComputedStyle(input).direction === 'rtl') ? 0 : input.value.length;
}

interface Entry {
	color: Color | null;
	/** The colour exactly, when it was given as text, which may be outside sRGB */
	exact: Oklch | null;
}

function toEntry(value: string | Color | null | undefined): Entry {
	if (value == null) return { color: null, exact: null };
	if (typeof value !== 'string') return { color: value, exact: null };
	const parsed = parseAnyColor(value);
	return { color: safeParse(value) ?? parsed?.color ?? null, exact: parsed?.oklch ?? null };
}

function oklchOf(color: Color): Oklch | null {
	return parseAnyColor(color.toString('rgb'))?.oklch ?? null;
}

function oklchString(color: Color | null): string | null {
	const exact = color && oklchOf(color);
	return color && exact ? formatOklch(exact, color.getChannelValue('alpha')) : null;
}

// Whether an exact colour comes to this Color in sRGB, so it's the same colour and can be shown as it was given. From the
// numbers, not formatOklch's text, as rounding them can land a step away
function sameColor(exact: Oklch, color: Color): boolean {
	return fromOklch(exact)?.color.toString('hex') === color.toString('hex');
}

function safeParse(value: string): Color | null {
	try {
		return parseColor(value);
	} catch {
		return null;
	}
}
