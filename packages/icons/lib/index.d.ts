import type { IconName } from '../data.js'

export type { IconName, LineIconName, SolidIconName } from '../data.js'
export type IconVariant = 'line' | 'solid'
export type IconSize = 16 | 24
/** How an icon with levels is coloured: as drawn, one colour with each level fainter, or a colour for each level */
export type IconRendering = 'monochrome' | 'hierarchical' | 'palette'

export interface IconOptions {
  variant?: IconVariant
  /** The drawn size, which is also the rendered size. Default: 16 */
  size?: IconSize
  /** Gives the icon role="img" and this label. Without it the icon is hidden from screen readers. */
  label?: string
  /** Default: monochrome. An icon with no levels looks the same in all three */
  rendering?: IconRendering
  /** For palette: the primary, secondary and tertiary colours. The third falls back to the second. Leave it out to set --icon-secondary and --icon-tertiary in CSS */
  palette?: string[]
}

export interface ResolvedIcon {
  name: IconName
  variant: IconVariant
  size: IconSize
  viewBox: string
  body: string
  parts?: string[]
  levels?: string[]
}

export declare const variants: IconVariant[]
export declare const sizes: IconSize[]
export declare function resolveIcon(name: IconName, options?: Pick<IconOptions, 'variant' | 'size'>): ResolvedIcon | null
export declare function iconAttributes(options?: Pick<IconOptions, 'size' | 'label'>): Record<string, string | number>
/** How faint each level is in hierarchical rendering */
export declare const hierarchicalOpacity: { secondary: number; tertiary: number }
export declare function renderingVariables(rendering?: IconRendering, palette?: string[]): Record<string, string | number>
export declare function toSvg(name: IconName, options?: IconOptions & { class?: string }): string
export declare function iconNames(filter?: { variant?: IconVariant; size?: IconSize }): IconName[]

/** What an icon's for as well as what it shows, so a search for copy finds square-on-square */
export declare function iconTerms(name: IconName): string[]
/** Whether a search, such as a picker's, finds an icon, by its name or what it's for. Each word has to match */
export declare function matchesIcon(name: string, search: string): boolean
