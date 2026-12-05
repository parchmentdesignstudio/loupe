import type { ForwardRefExoticComponent, RefAttributes, SVGProps } from 'react'
import type { IconRendering, IconSize, IconVariant } from '../index.js'

export interface NamedIconProps extends Omit<SVGProps<SVGSVGElement>, 'name' | 'ref'> {
  variant?: IconVariant
  size?: IconSize
  label?: string
  rendering?: IconRendering
  palette?: string[]
}

export type IconComponent = ForwardRefExoticComponent<NamedIconProps & RefAttributes<SVGSVGElement>>

export declare function createIcon(
  displayName: string,
  name: string,
  variants: Partial<Record<`${IconVariant}/${IconSize}`, { viewBox: string; body: string }>>,
): IconComponent
