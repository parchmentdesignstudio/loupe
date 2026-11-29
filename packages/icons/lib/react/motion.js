import { createElement, forwardRef, useId, useMemo } from 'react'
import { iconAttributes } from '../attributes.js'
import { resolveMotionIcon } from '../motion.js'

// An icon that moves, at rest. Play it with playMotion from @parchment/icons/motion, or mark what holds it with
// data-motion-trigger and call playMotionOnHover once
export const MotionIcon = forwardRef(function MotionIcon({ name, label, ...rest }, ref) {
  const id = useId()
  const icon = useMemo(() => resolveMotionIcon(name, { id }), [name, id])
  return createElement('svg', {
    ...iconAttributes({ label }),
    viewBox: icon.viewBox,
    'data-motion': name,
    ref,
    ...rest,
    dangerouslySetInnerHTML: { __html: icon.body },
  })
})

export default MotionIcon
