import type { ForwardRefExoticComponent, RefAttributes, SVGProps } from 'react'
import type { MotionIconName } from '../motion.js'

export interface MotionIconProps extends Omit<SVGProps<SVGSVGElement>, 'name' | 'ref'> {
  name: MotionIconName
  label?: string
}

export declare const MotionIcon: ForwardRefExoticComponent<MotionIconProps & RefAttributes<SVGSVGElement>>
export default MotionIcon
