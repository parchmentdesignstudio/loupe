import data from '../data.js'
import terms from '../terms.js'
import { iconAttributes } from './attributes.js'
import { hierarchicalOpacity, renderingVariables } from './rendering.js'

export { iconAttributes, hierarchicalOpacity, renderingVariables }
export const variants = ['line', 'solid']
export const sizes = [16, 24]

// Icons render only at the size they’re drawn, never scaled.
export function resolveIcon(name, { variant = 'solid', size = 16 } = {}) {
  const icon = data[`${variant}/${size}/${name}`]
  return icon ? { ...icon, name, variant, size } : null
}

function escape(value) {
  return String(value).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
}

// A complete <svg> string, for templates, emails or anything without a component.
export function toSvg(name, { variant = 'solid', size = 16, label, class: className, rendering, palette } = {}) {
  const icon = resolveIcon(name, { variant, size })
  if (!icon) throw new Error(`No ${variant} icon called ${name} drawn at ${size}px`)
  const style = Object.entries(renderingVariables(rendering, palette)).map(([k, v]) => `${k}:${v}`).join(';')
  const attrs = { ...iconAttributes({ size, label }), viewBox: icon.viewBox, ...(className ? { class: className } : {}), ...(style ? { style } : {}) }
  const open = Object.entries(attrs).map(([k, v]) => `${k}="${escape(v)}"`).join(' ')
  return `<svg ${open}>${icon.body}</svg>`
}

export function iconNames({ variant, size } = {}) {
  return Object.keys(data)
    .map((key) => key.split('/'))
    .filter(([v, s]) => (!variant || v === variant) && (!size || Number(s) === size))
    .map(([, , name]) => name)
    .filter((name, i, list) => list.indexOf(name) === i)
    .sort()
}

// What an icon's for as well as what it shows, so a search for copy finds square-on-square
export function iconTerms(name) {
  return terms[name] ?? []
}

// Whether a search, such as a picker's, finds an icon, by its name or what it's for. Each word has to match
export function matchesIcon(name, search) {
  const words = search.toLowerCase().split(/\s+/).filter(Boolean)
  const haystack = [name.replace(/-/g, ' '), name, ...iconTerms(name)].join(' ').toLowerCase()
  return words.every((word) => haystack.includes(word))
}
