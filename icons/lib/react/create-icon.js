import { createElement, forwardRef } from 'react'
import { iconAttributes } from '../attributes.js'

// Builds a single tree-shakeable icon component holding only its own variant/size markup
export function createIcon(displayName, name, variants) {
  const Component = forwardRef(function LoupeIcon({ variant = 'solid', size = 16, label, ...rest }, ref) {
    const icon = variants[`${variant}/${size}`]
    if (!icon) throw new Error(`No ${variant} icon called ${name} drawn at ${size}px`)
    return createElement('svg', {
      ...iconAttributes({ size, label }),
      viewBox: icon.viewBox,
      ref,
      ...rest,
      dangerouslySetInnerHTML: { __html: icon.body },
    })
  })
  Component.displayName = displayName
  return Component
}
