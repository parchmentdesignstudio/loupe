// How faint each level is in hierarchical rendering. The one place to change them: the components, toSvg() and
// the preview all read these, and nothing in Sketch depends on them
export const hierarchicalOpacity = { secondary: 0.6, tertiary: 0.2 }

// How an icon with levels is coloured. Monochrome draws it as it was drawn. Hierarchical keeps one colour and fades
// each level. Palette gives each level a colour: the first is the icon's own, and the third falls back to the second.
// Returned as CSS variables for the icon's style, so it works with no stylesheet. An icon with no levels ignores them.
// Here rather than in index.js, so a named icon can read them without the whole table of icons coming with it
export function renderingVariables(rendering = 'monochrome', palette = []) {
  if (rendering === 'hierarchical') {
    return { '--icon-secondary-opacity': hierarchicalOpacity.secondary, '--icon-tertiary-opacity': hierarchicalOpacity.tertiary, '--icon-knockout': 'currentColor' }
  }
  if (rendering !== 'palette') return {}
  const [primary, secondary, tertiary = secondary] = palette
  return {
    ...(primary ? { color: primary } : {}),
    ...(secondary ? { '--icon-secondary': secondary } : {}),
    ...(tertiary ? { '--icon-tertiary': tertiary } : {}),
    '--icon-secondary-opacity': 1,
    '--icon-tertiary-opacity': 1,
    '--icon-knockout': 'currentColor',
  }
}
