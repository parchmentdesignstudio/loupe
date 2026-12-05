import type { HTMLAttributes } from 'react';
export type FileKind = 'text' | 'data' | 'sheet' | 'pdf' | 'code' | 'design' | 'media';
/** A file's extension, in lower case with no dot, from its name, such as pdf from Report.PDF. A name with no dot is taken as the extension itself */
export declare function fileExtension(name: string): string;
/** The kind of file a name or an extension is, which a FileBadge is coloured by. Text for any it doesn't know */
export declare function fileKind(name: string): FileKind;
export declare const fileBadge: import("tailwind-variants").TVReturnType<{
    kind: {
        text: string;
        data: string;
        sheet: string;
        pdf: string;
        code: string;
        design: string;
        media: string;
    };
}, undefined, "inline-flex shrink-0 items-center justify-center rounded-(--file-badge-radius) bg-[color-mix(in_oklab,var(--file-badge)_20%,transparent)] px-(--file-badge-padding-x) font-(family-name:--typeface-body) text-(length:--file-badge-size,0.625rem) leading-(--file-badge-line-height,0.875rem) font-(--file-badge-font-weight) tracking-[0.03em] text-(color:--file-badge-text) uppercase", undefined, undefined, undefined>;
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
export declare function FileBadge({ name, kind, className, ...props }: FileBadgeProps): import("react").JSX.Element;
