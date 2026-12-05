import type { HTMLAttributes } from 'react';
import { tv } from './tv.js';

export type FileKind = 'text' | 'data' | 'sheet' | 'pdf' | 'code' | 'design' | 'media';

// What each extension is a kind of. Anything not here is text, the neutral one, so an extension nobody listed still
// gets a badge
const kinds: Record<Exclude<FileKind, 'text'>, string[]> = {
	data: ['json', 'jsonl', 'js', 'jsx', 'mjs', 'cjs', 'yaml', 'yml', 'toml', 'xml'],
	sheet: ['csv', 'tsv', 'xls', 'xlsx', 'numbers', 'ods'],
	pdf: ['pdf'],
	code: ['ts', 'tsx', 'html', 'htm', 'astro', 'vue', 'svelte', 'py', 'rb', 'go', 'rs', 'swift', 'php', 'java', 'c', 'cpp', 'sh', 'sql', 'doc', 'docx', 'pages', 'rtf'],
	design: ['css', 'scss', 'sass', 'less', 'sketch', 'fig', 'psd', 'ai', 'elyx'],
	media: ['png', 'jpg', 'jpeg', 'gif', 'webp', 'avif', 'heic', 'svg', 'mp3', 'wav', 'm4a', 'mp4', 'mov', 'webm'],
};
const kindOf = new Map(Object.entries(kinds).flatMap(([kind, extensions]) => extensions.map((extension) => [extension, kind as FileKind])));

/** A file's extension, in lower case with no dot, from its name, such as pdf from Report.PDF. A name with no dot is taken as the extension itself */
export function fileExtension(name: string) {
	return name.trim().split('.').pop()?.toLowerCase() ?? '';
}

/** The kind of file a name or an extension is, which a FileBadge is coloured by. Text for any it doesn't know */
export function fileKind(name: string): FileKind {
	return kindOf.get(fileExtension(name)) ?? 'text';
}

// Each kind sets --file-badge, its hue, which the fill is a tint of, and --file-badge-text, that hue dark enough to
// read in the light and light enough in the dark. The letters are small capitals on a 14px line, so the badge sits
// inside a small chip's 16px line without growing it
export const fileBadge = tv({
	base: 'inline-flex shrink-0 items-center justify-center rounded-(--file-badge-radius) bg-[color-mix(in_oklab,var(--file-badge)_20%,transparent)] px-(--file-badge-padding-x) font-(family-name:--typeface-body) text-(length:--file-badge-size,0.625rem) leading-(--file-badge-line-height,0.875rem) font-(--file-badge-font-weight) tracking-[0.03em] text-(color:--file-badge-text) uppercase',
	variants: {
		kind: {
			text: '[--file-badge:var(--file-badge-text-fill,var(--color-file-text))] [--file-badge-text:var(--file-badge-text-mark,var(--color-file-text-mark))]',
			data: '[--file-badge:var(--file-badge-data-fill,var(--color-file-data))] [--file-badge-text:var(--file-badge-data-mark,var(--color-file-data-mark))]',
			sheet: '[--file-badge:var(--file-badge-sheet-fill,var(--color-file-sheet))] [--file-badge-text:var(--file-badge-sheet-mark,var(--color-file-sheet-mark))]',
			pdf: '[--file-badge:var(--file-badge-pdf-fill,var(--color-file-pdf))] [--file-badge-text:var(--file-badge-pdf-mark,var(--color-file-pdf-mark))]',
			code: '[--file-badge:var(--file-badge-code-fill,var(--color-file-code))] [--file-badge-text:var(--file-badge-code-mark,var(--color-file-code-mark))]',
			design: '[--file-badge:var(--file-badge-design-fill,var(--color-file-design))] [--file-badge-text:var(--file-badge-design-mark,var(--color-file-design-mark))]',
			media: '[--file-badge:var(--file-badge-media-fill,var(--color-file-media))] [--file-badge-text:var(--file-badge-media-mark,var(--color-file-media-mark))]',
		},
	},
	defaultVariants: { kind: 'text' },
});

export interface FileBadgeProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
	/** The file's name, or just its extension: report.pdf, .pdf or pdf all read PDF */
	name: string;
	/** The colour, when the extension alone doesn't say what the file is. Worked out from the extension otherwise */
	kind?: FileKind;
}

/**
 * A file's extension as a small coloured badge, such as PDF or CSV, to start a Chip for a file with. It works for any
 * extension, with no icon to draw. The colour only backs up the letters, which say it all
 */
export function FileBadge({ name, kind, className, ...props }: FileBadgeProps) {
	// Past six letters it would crowd out the name beside it, so a longer one is cut to four
	const extension = fileExtension(name);
	return (
		<span {...props} data-file-badge="" className={fileBadge({ kind: kind ?? fileKind(name), className })}>
			{extension.length > 6 ? extension.slice(0, 4) : extension}
			{/* Read out between the letters and the name after them, which would otherwise run together */}
			<span className="sr-only"> file: </span>
		</span>
	);
}
