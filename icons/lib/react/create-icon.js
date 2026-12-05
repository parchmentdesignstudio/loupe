import { createElement, forwardRef } from 'react'
import { iconAttributes } from '../attributes.js'
import { renderingVariables } from '../rendering.js'

// Builds a single tree-shakeable icon component holding only its own variant/size markup
export function createIcon(displayName, name, variants) {
  const Component = forwardRef(function LoupeIcon({ variant = 'solid', size = 16, label, rendering, palette, style, ...rest }, ref) {
    const icon = variants[`${variant}/${size}`]
    if (!icon) throw new Error(`No ${variant} icon called ${name} drawn at ${size}px`)
    const variables = renderingVariables(rendering, palette)
    return createElement('svg', {
      ...iconAttributes({ size, label }),
      viewBox: icon.viewBox,
      ref,
      ...rest,
      ...(style || Object.keys(variables).length ? { style: { ...variables, ...style } } : {}),
      dangerouslySetInnerHTML: { __html: icon.body },
    })
  })
  Component.displayName = displayName
  return Component
}
