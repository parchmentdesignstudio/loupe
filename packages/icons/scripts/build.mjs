#!/usr/bin/env node
// Turns the raw Sketch exports in source/<variant>/<size>/<name>.svg into:
//   svg/      clean SVG files using currentColor
//   sprite/   one <symbol> sprite per variant and size
//   data.js   every icon’s viewBox and markup, for the components
//   icons.json, data.d.ts

import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { optimize } from 'svgo'
import { hierarchicalOpacity } from '../lib/rendering.js'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const SOURCE = path.join(ROOT, 'source')
const NAME = /^(line|solid)\/(16|24)\/([a-z0-9-]+)\.svg$/

// Sketch writes #hex, rgb() or color(display-p3 r g b) with 0–1 channels.
function rgbOf(value) {
  const v = value.trim().toLowerCase()
  if (v === 'white') return [1, 1, 1]
  if (v === 'black') return [0, 0, 0]
  let m = /^#([0-9a-f]{6})$/.exec(v)
  if (m) return [0, 2, 4].map((i) => parseInt(m[1].slice(i, i + 2), 16) / 255)
  m = /^#([0-9a-f]{3})$/.exec(v)
  if (m) return m[1].split('').map((c) => parseInt(c + c, 16) / 255)
  m = /^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)/.exec(v)
  if (m) return [m[1], m[2], m[3]].map((n) => parseFloat(n) / 255)
  m = /^color\(\s*[\w-]+\s+([\d.]+)\s+([\d.]+)\s+([\d.]+)/.exec(v)
  if (m) return [m[1], m[2], m[3]].map(parseFloat)
  return null
}

const ICON_FILL = 'var(--icon-fill, Canvas)'

// Dark paint follows the text colour. Light paint is the knock-out behind a
// line icon, which sites theme through --icon-fill (the page background, Canvas, by default).
// In a solid icon it's a tint inside the shape, such as a screen, so it's the text colour
// faintly, as an area fill is (20%), and reads on any background rather than as a
// white patch on a dark one or a grey one.
const TINT = '0.2'

const recolour = (isSolid) => ({
  name: 'recolour',
  fn: () => ({
    element: {
      enter(node, parent) {
        if (node.name === 'mask' || parent?.inMask) node.inMask = true
        if (node.inMask) {
          if (SHAPES.has(node.name) && node.attributes.fill === undefined && node.name !== 'mask') node.attributes.fill = '#fff'
          return
        }
        for (const attr of ['fill', 'stroke']) {
          const value = node.attributes[attr]
          if (!value || value === 'none') continue
          const rgb = rgbOf(value)
          if (!rgb) continue
          const light = 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2] > 0.5
          if (light && attr === 'fill' && isSolid) {
            node.attributes.fill = 'currentColor'
            node.attributes.opacity = TINT
          } else if (light && attr === 'fill') {
            delete node.attributes.fill
            node.attributes.style = `fill:${ICON_FILL}`
          } else {
            node.attributes[attr] = 'currentColor'
          }
        }
      },
    },
  }),
})

// The line icons come from iamsteve, styled with its Tailwind utilities
// (stroke-current stroke-2 sl-r) rather than attributes.
function paintOf(classes) {
  const paint = {}
  for (const c of classes.split(/\s+/)) {
    let m
    if (!c || c.includes(':')) continue
    if (c === 'fill-none') paint.fill = 'none'
    else if (/^fill-current(color)?$/i.test(c)) paint.fill = 'currentColor'
    else if (c === 'fill-(--icon-fill-bg)') paint.style = 'fill:var(--icon-fill-bg, color-mix(in oklab, Canvas 70%, currentColor))'
    else if (c === 'fill-success') paint.style = `fill:var(--icon-success, ${ICON_FILL})`
    else if (/^fill-/.test(c)) paint.style = `fill:${ICON_FILL}`
    else if (/^stroke-current(color)?$/i.test(c)) paint.stroke = 'currentColor'
    else if ((m = /^(?:stroke|sw)-\[?(\d*\.?\d+)\]?$/.exec(c))) paint['stroke-width'] = m[1]
    else if (c === 'sl-r') Object.assign(paint, { 'stroke-linecap': 'round', 'stroke-linejoin': 'round' })
    else if (c === 'sl-s') Object.assign(paint, { 'stroke-linecap': 'round', 'stroke-linejoin': 'miter' })
    else if ((m = /^slc-([rsb])$/.exec(c))) paint['stroke-linecap'] = { r: 'round', s: 'square', b: 'butt' }[m[1]]
    else if ((m = /^opacity-(\d+)$/.exec(c))) paint.opacity = String(Number(m[1]) / 100)
  }
  if (paint.style) delete paint.fill
  return paint
}

const SHAPES = new Set(['path', 'circle', 'rect', 'line', 'polyline', 'polygon', 'ellipse'])

const classesToAttributes = {
  name: 'classesToAttributes',
  fn: () => ({
    element: {
      enter(node, parent) {
        const ownPaint = paintOf(node.attributes.class || '')
        delete node.attributes.class
        for (const [k, v] of Object.entries(ownPaint)) if (node.attributes[k] === undefined) node.attributes[k] = v
        const filled = node.attributes.fill !== undefined || node.attributes.style?.includes('fill')
        const stroked = node.attributes.stroke && node.attributes.stroke !== 'none'
        node.hasFill = filled || parent?.hasFill
        node.hasStroke = stroked || parent?.hasStroke
        // A stroked shape with no fill anywhere is line work, not a black blob.
        if (SHAPES.has(node.name) && node.hasStroke && !node.hasFill) node.attributes.fill = 'none'
        // Unpainted shapes draw black by default, so keep them solid.
        if (SHAPES.has(node.name) && !node.hasStroke && !node.hasFill && !node.inMask) node.attributes.fill = 'currentColor'
        if (node.name === 'mask' || parent?.inMask) node.inMask = true
        if (node.name === 'svg') {
          const paint = {}
          for (const k of ['fill', 'stroke', 'stroke-width', 'stroke-linecap', 'stroke-linejoin', 'style', 'opacity']) {
            if (node.attributes[k] !== undefined && (k !== 'fill' || node.attributes[k] !== 'none')) {
              paint[k] = node.attributes[k]
              delete node.attributes[k]
            }
          }
          if (Object.keys(paint).length) {
            node.children = [{ type: 'element', name: 'g', attributes: paint, children: node.children }]
          }
        }
      },
    },
  }),
}

// A layer or group named part-<name> in Sketch (part-body, part-wheel) is a
// moving part. Sketch exports the name as its id, which becomes
// data-part="<name>" for a site to animate. Everything else still merges.
const PART = /^part-([a-z0-9]+(?:-[a-z0-9]+)*)$/

const markParts = {
  name: 'markParts',
  fn: () => ({
    element: {
      enter(node) {
        const m = PART.exec(String(node.attributes.id || '').toLowerCase())
        if (!m) return
        node.attributes['data-part'] = m[1]
        delete node.attributes.id
      },
    },
  }),
}

// A layer or group named level-secondary or level-tertiary in Sketch, or given
// that id in a line icon's source, is a level: it stays apart from the rest,
// takes its colour from --icon-secondary or --icon-tertiary and its opacity
// from --icon-secondary-opacity or --icon-tertiary-opacity. Unset, those fall
// back to currentColor and the opacity the layer was drawn with, so the icon
// looks as it always did. Everything unnamed is the primary level.
// level-knockout is a glyph drawn in the hole it leaves in a level beneath it,
// such as the arrow in a circle. It paints with --icon-knockout and is clear
// without it, so the hole stays a hole. A part and a level combine by nesting
// one inside the other.
const LEVEL = /^level-(secondary|tertiary|knockout)$/

const markLevels = {
  name: 'markLevels',
  fn: () => ({
    element: {
      enter(node) {
        const m = LEVEL.exec(String(node.attributes.id || '').toLowerCase())
        if (!m) return
        node.attributes['data-level'] = m[1]
        delete node.attributes.id
        if (m[1] !== 'knockout') return
        // Whatever it's filled with in Sketch, it's a shape like any other until paintLevels
        const visit = (n) => {
          if (n.attributes.fill && n.attributes.fill !== 'none') n.attributes.fill = 'currentColor'
          for (const child of n.children || []) if (child.type === 'element') visit(child)
        }
        visit(node)
      },
    },
  }),
}

// Runs after the rest, as a style holds SVGO back from applying a transform
const paintLevels = {
  name: 'paintLevels',
  fn: () => ({
    root: {
      exit(root) {
        const add = (node, rule) => { node.attributes.style = [node.attributes.style, rule].filter(Boolean).join(';') }
        const paintIn = (node, paint) => {
          for (const attr of ['fill', 'stroke']) {
            if (node.attributes[attr] !== 'currentColor') continue
            delete node.attributes[attr]
            add(node, `${attr}:${paint}`)
          }
          for (const child of node.children || []) if (child.type === 'element') paintIn(child, paint)
        }
        const visit = (node, inherited) => {
          for (const child of node.children || []) {
            if (child.type !== 'element') continue
            const level = child.attributes['data-level']
            if (level) {
              const paint = level === 'knockout' ? 'var(--icon-knockout, none)' : `var(--icon-${level}, currentColor)`
              // Opacity goes first, as the mask utilities drop a style that starts with a fill variable
              if (level !== 'knockout') {
                add(child, `opacity:var(--icon-${level}-opacity, ${String(Number(child.attributes.opacity ?? 1)).replace(/^0\./, '.')})`)
                delete child.attributes.opacity
              }
              // Paint set on a group above the level doesn't reach a variable, so the level takes its own
              for (const attr of ['fill', 'stroke']) {
                if (child.attributes[attr] === undefined && inherited[attr] === 'currentColor') child.attributes[attr] = 'currentColor'
              }
              paintIn(child, paint)
              continue
            }
            visit(child, { fill: child.attributes.fill ?? inherited.fill, stroke: child.attributes.stroke ?? inherited.stroke })
          }
        }
        visit(root, {})
      },
    },
  }),
}

// Layers sharing a part name move as one, so they're gathered into a single
// <g data-part> where the first of them was.
const gatherParts = {
  name: 'gatherParts',
  fn: () => ({
    root: {
      exit(root) {
        const found = new Map()
        const visit = (node) => {
          for (const child of node.children || []) {
            if (child.type !== 'element') continue
            const part = child.attributes['data-part']
            if (!part) { visit(child); continue }
            if (!found.has(part)) found.set(part, [])
            found.get(part).push({ node: child, parent: node })
          }
        }
        visit(root)
        for (const [part, list] of found) {
          const parent = list[0].parent
          if (list.length < 2 || list.some((e) => e.parent !== parent)) continue
          const nodes = list.map((e) => e.node)
          nodes.forEach((n) => delete n.attributes['data-part'])
          const at = parent.children.indexOf(nodes[0])
          parent.children = parent.children.filter((c) => !nodes.includes(c))
          parent.children.splice(at, 0, { type: 'element', name: 'g', attributes: { 'data-part': part }, children: nodes })
        }
      },
    },
  }),
}

// Sketch exports an outline mask as <mask fill="white"> on the layers it masks.
// It clips, so it becomes a clipPath, which ignores paint, where a mask’s shape
// would pick up currentColor. A part’s clip moves onto a group around the part,
// so the clip stays put while the part moves through it, as a ferry’s hull
// slides past its waterline.
const URL_REF = /^url\(#(.+)\)$/

const holdClips = {
  name: 'holdClips',
  fn: () => ({
    root: {
      exit(root) {
        const all = []
        const byId = new Map()
        const visit = (node) => {
          for (const child of node.children || []) {
            if (child.type !== 'element') continue
            all.push({ node: child, parent: node })
            if (child.attributes.id) byId.set(child.attributes.id, child)
            visit(child)
          }
        }
        visit(root)

        const clips = new Set()
        for (const { node } of all) {
          if (node.name !== 'mask' || node.attributes.fill !== 'white') continue
          node.name = 'clipPath'
          node.attributes = { id: node.attributes.id }
          node.children = node.children.map((child) => {
            if (child.type !== 'element' || child.name !== 'use') return child
            if (['x', 'y', 'transform'].some((a) => child.attributes[a] !== undefined)) return child
            const ref = byId.get(String(child.attributes.href ?? child.attributes['xlink:href'] ?? '').replace(/^#/, ''))
            if (!ref || !SHAPES.has(ref.name)) return child
            const { id: _id, fill: _fill, style: _style, ...shape } = ref.attributes
            return { type: 'element', name: ref.name, attributes: shape, children: [] }
          })
          clips.add(node.attributes.id)
        }
        for (const { node } of all) {
          const m = URL_REF.exec(node.attributes.mask || '')
          if (!m || !clips.has(m[1])) continue
          node.attributes['clip-path'] = node.attributes.mask
          delete node.attributes.mask
        }

        // The shapes the clips took in are no longer used where Sketch defined them
        const used = new Set()
        const refs = (node) => {
          for (const child of node.children || []) {
            if (child.type !== 'element') continue
            for (const value of Object.values(child.attributes)) for (const m of String(value).matchAll(/#([\w-]+)/g)) used.add(m[1])
            refs(child)
          }
        }
        refs(root)
        for (const { node, parent } of all) {
          if (node.name !== 'defs') continue
          node.children = node.children.filter((c) => c.type !== 'element' || !c.attributes.id || used.has(c.attributes.id))
          if (!node.children.some((c) => c.type === 'element')) parent.children = parent.children.filter((c) => c !== node)
        }

        for (const { node, parent } of all) {
          if (!node.attributes['data-part']) continue
          const hold = {}
          for (const a of ['transform', 'clip-path', 'mask']) {
            if (node.attributes[a] === undefined) continue
            hold[a] = node.attributes[a]
          }
          if (!hold['clip-path'] && !hold.mask) continue
          for (const a of Object.keys(hold)) delete node.attributes[a]
          parent.children[parent.children.indexOf(node)] = { type: 'element', name: 'g', attributes: hold, children: [node] }
        }
      },
    },
  }),
}

function clean(raw, id) {
  const svg = optimize(raw, {
    multipass: true,
    plugins: [
      markParts,
      markLevels,
      classesToAttributes,
      recolour(id.startsWith('solid-')),
      {
        name: 'preset-default',
        params: { overrides: { convertColors: false } },
      },
      'removeDimensions',
      'removeTitle',
      'removeXlink',
      { name: 'prefixIds', params: { prefix: id, delim: '-' } },
      { name: 'removeAttrs', params: { attrs: ['svg:(version|class|data-name)'] } },
      gatherParts,
    ],
  }).data
  // After the rest, as SVGO would collapse a part's wrapper again
  return optimize(svg, { plugins: [holdClips, paintLevels] }).data
}

// Each part an icon names, and any that keeps a transform of its own, which a
// CSS animation would replace.
function partsOf(svg) {
  const tags = [...svg.matchAll(/<[^>]*\bdata-part="([^"]+)"[^>]*>/g)]
  return {
    parts: [...new Set(tags.map((m) => m[1]))],
    transformed: tags.filter((m) => /\stransform="/.test(m[0])).map((m) => m[1]),
  }
}

// The levels an icon names besides the primary one
function levelsOf(svg) {
  return [...new Set([...svg.matchAll(/\bdata-level="([^"]+)"/g)].map((m) => m[1]))]
}

function walk(dir) {
  if (!fs.existsSync(dir)) return []
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name)
    return entry.isDirectory() ? walk(full) : [full]
  })
}

function write(file, text) {
  fs.mkdirSync(path.dirname(file), { recursive: true })
  fs.writeFileSync(file, text)
}

function build() {
  const started = Date.now()
  const icons = {}
  const skipped = []
  const empty = []
  const transformed = []

  for (const file of walk(SOURCE).sort()) {
    const rel = path.relative(SOURCE, file).split(path.sep).join('/')
    if (!rel.endsWith('.svg')) continue
    const match = NAME.exec(rel)
    if (!match) { skipped.push(rel); continue }
    const [, variant, size, name] = match
    const key = `${variant}/${size}/${name}`
    const svg = clean(fs.readFileSync(file, 'utf8'), `${variant}-${size}-${name}`)
    const viewBox = /viewBox="([^"]+)"/.exec(svg)[1]
    const body = svg.replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '')
    if (!body.trim()) { empty.push(key); continue }
    const found = partsOf(body)
    if (found.transformed.length) transformed.push(`${key} (${found.transformed.join(', ')})`)
    const levels = levelsOf(body)
    icons[key] = { variant, size: Number(size), name, viewBox, body, ...(found.parts.length ? { parts: found.parts } : {}), ...(levels.length ? { levels } : {}) }
  }

  for (const dir of ['svg', 'sprite', 'css']) fs.rmSync(path.join(ROOT, dir), { recursive: true, force: true })

  const sprites = {}
  for (const [key, icon] of Object.entries(icons)) {
    const size = icon.size
    write(
      path.join(ROOT, 'svg', `${key}.svg`),
      `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="${icon.viewBox}" fill="none">${icon.body}</svg>\n`,
    )
    const sprite = `${icon.variant}-${icon.size}`
    ;(sprites[sprite] ||= []).push(`<symbol id="${icon.name}" viewBox="${icon.viewBox}" fill="none">${icon.body}</symbol>`)
  }
  for (const [sprite, symbols] of Object.entries(sprites)) {
    write(
      path.join(ROOT, 'sprite', `${sprite}.svg`),
      `<svg xmlns="http://www.w3.org/2000/svg" style="display:none">\n${symbols.join('\n')}\n</svg>\n`,
    )
  }

  const data = Object.fromEntries(Object.entries(icons).map(([key, i]) => [key, { viewBox: i.viewBox, body: i.body, ...(i.parts ? { parts: i.parts } : {}), ...(i.levels ? { levels: i.levels } : {}) }]))
  write(path.join(ROOT, 'data.js'), `export default ${JSON.stringify(data, null, 2)}\n`)

  const parts = Object.fromEntries(Object.entries(icons).filter(([, i]) => i.parts).map(([key, i]) => [key, i.parts]))
  write(path.join(ROOT, 'parts.json'), JSON.stringify(parts, null, 2) + '\n')

  const byVariant = { line: { 16: [], 24: [] }, solid: { 16: [], 24: [] } }
  for (const icon of Object.values(icons)) byVariant[icon.variant][icon.size].push(icon.name)
  write(path.join(ROOT, 'icons.json'), JSON.stringify(byVariant, null, 2) + '\n')

  const names = [...new Set(Object.values(icons).map((i) => i.name))].sort()
  const union = (list) => (list.length ? list.map((n) => `'${n}'`).join(' | ') : 'never')
  write(
    path.join(ROOT, 'data.d.ts'),
    [
      `export type IconName = ${union(names)}`,
      `export type LineIconName = ${union([...new Set([...byVariant.line[16], ...byVariant.line[24]])].sort())}`,
      `export type SolidIconName = ${union([...new Set([...byVariant.solid[16], ...byVariant.solid[24]])].sort())}`,
      `declare const data: Record<string, { viewBox: string; body: string; parts?: string[]; levels?: string[] }>`,
      `export default data`,
      '',
    ].join('\n'),
  )

  // One tree-shakeable ESM component module per icon, like lucide-react, so React bundles only ship the icons they import
  const pascalOf = (name) => name.split('-').map((part) => part[0].toUpperCase() + part.slice(1)).join('')
  const reactIconsDir = path.join(ROOT, 'lib/react/icons')
  fs.rmSync(reactIconsDir, { recursive: true, force: true })
  const byName = new Map()
  for (const icon of Object.values(icons)) {
    if (!byName.has(icon.name)) byName.set(icon.name, {})
    byName.get(icon.name)[`${icon.variant}/${icon.size}`] = { viewBox: icon.viewBox, body: icon.body }
  }
  const reactExports = []
  const reactTypes = []
  for (const name of names) {
    const component = pascalOf(name)
    const variants = byName.get(name)
    write(
      path.join(reactIconsDir, `${name}.js`),
      [
        `import { createIcon } from '../create-icon.js'`,
        `export const ${component} = /*#__PURE__*/ createIcon(${JSON.stringify(component)}, ${JSON.stringify(name)}, ${JSON.stringify(variants)})`,
        `export default ${component}`,
        '',
      ].join('\n'),
    )
    write(
      path.join(reactIconsDir, `${name}.d.ts`),
      [
        `import type { IconComponent } from '../create-icon.js'`,
        `export declare const ${component}: IconComponent`,
        `export default ${component}`,
        '',
      ].join('\n'),
    )
    reactExports.push(`export { ${component} } from './icons/${name}.js'`)
    reactTypes.push(`export { ${component} } from './icons/${name}.js'`)
  }
  write(
    path.join(ROOT, 'lib/react/index.js'),
    [
      `export { createIcon } from './create-icon.js'`,
      `export { Icon, default } from './dynamic.js'`,
      `export { MotionIcon } from './motion.js'`,
      ...reactExports,
      '',
    ].join('\n'),
  )
  write(
    path.join(ROOT, 'lib/react/index.d.ts'),
    [
      `export { createIcon, type IconComponent, type NamedIconProps } from './create-icon.js'`,
      `export { Icon, default, type IconProps } from './dynamic.js'`,
      `export { MotionIcon, type MotionIconProps } from './motion.js'`,
      ...reactTypes,
      '',
    ].join('\n'),
  )

  // Zero-JS Tailwind v4 CSS mask utilities: only icons referenced in HTML/templates are emitted into the built stylesheet
  const maskUri = (icon) => {
    const body = icon.body
      .replace(/style="fill:var\(--icon-[^"]+\)"/g, 'fill="none"')
      .replace(/currentColor/g, '#000')
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${icon.viewBox}" fill="none">${body}</svg>`
    const encoded = svg
      .replace(/\s+/g, ' ')
      .replace(/"/g, "'")
      .replace(/%/g, '%25')
      .replace(/#/g, '%23')
      .replace(/</g, '%3C')
      .replace(/>/g, '%3E')
    return `url("data:image/svg+xml,${encoded}")`
  }
  const maskUtility = (utilityName, icon) => {
    const uri = maskUri(icon)
    return [
      `@utility ${utilityName} {`,
      `  --icon-mask: ${uri};`,
      `  display: inline-block;`,
      `  flex-shrink: 0;`,
      `  vertical-align: middle;`,
      `  background-color: currentColor;`,
      `  -webkit-mask: var(--icon-mask) no-repeat center / 100% 100%;`,
      `  mask: var(--icon-mask) no-repeat center / 100% 100%;`,
      `  :where(&) {`,
      `    width: 1em;`,
      `    height: 1em;`,
      `  }`,
      `}`,
    ].join('\n')
  }
  const cssBlocks = [
    '/* Zero-JS Tailwind v4 icon mask utilities. Only icons used in your templates are emitted into the built CSS. */',
  ]
  for (const name of names) {
    const variants = byName.get(name)
    const fallback = variants['solid/16'] ?? variants['line/16'] ?? variants['line/24'] ?? Object.values(variants)[0]
    if (fallback) cssBlocks.push(maskUtility(`icon-${name}`, fallback))
    if (variants['solid/16']) cssBlocks.push(maskUtility(`icon-solid-${name}`, variants['solid/16']))
    if (variants['solid/24']) cssBlocks.push(maskUtility(`icon-solid-24-${name}`, variants['solid/24']))
    if (variants['line/16']) cssBlocks.push(maskUtility(`icon-line-${name}`, variants['line/16']))
    if (variants['line/24']) cssBlocks.push(maskUtility(`icon-line-24-${name}`, variants['line/24']))
  }
  write(path.join(ROOT, 'css/icons.css'), cssBlocks.join('\n\n') + '\n')

  const cells = Object.entries(icons)
    .map(([key, i]) => `<figure title="${key}"><svg width="${i.size * 2}" height="${i.size * 2}" viewBox="${i.viewBox}" fill="none">${i.body}</svg><figcaption>${i.name}</figcaption></figure>`)
    .join('\n')
  // Icons with levels, in each rendering, on a light and a dark panel. The variables match renderingVariables in lib/index.js
  const renderings = {
    Monochrome: () => '',
    Hierarchical: () => `--icon-secondary-opacity:${hierarchicalOpacity.secondary};--icon-tertiary-opacity:${hierarchicalOpacity.tertiary};--icon-knockout:currentColor`,
    Palette: ([primary, secondary, tertiary]) => `color:${primary};--icon-secondary:${secondary};--icon-tertiary:${tertiary};--icon-secondary-opacity:1;--icon-tertiary-opacity:1;--icon-knockout:currentColor`,
  }
  const panels = { light: ['#c2410c', '#0f766e', '#a8a29e'], dark: ['#fdba74', '#5eead4', '#78716c'] }
  const levelled = Object.entries(icons).filter(([, i]) => i.levels)
  const levelRows = Object.entries(panels)
    .map(([panel, palette]) => {
      const head = `<tr><th></th>${Object.keys(renderings).map((r) => `<th>${r}</th>`).join('')}</tr>`
      const rows = levelled
        .map(([key, i]) => {
          const cellsFor = Object.values(renderings)
            .map((style) => `<td>${[2, 1].map((scale) => `<svg width="${i.size * scale}" height="${i.size * scale}" viewBox="${i.viewBox}" fill="none" style="${style(palette)}">${i.body}</svg>`).join('')}</td>`)
            .join('')
          return `<tr><th>${key}</th>${cellsFor}</tr>`
        })
        .join('\n')
      return `<table class="${panel}">${head}\n${rows}</table>`
    })
    .join('\n')
  const levelSection = levelled.length ? `<h2>Levels</h2><section class="levels">\n${levelRows}\n</section>\n<h2>Every icon</h2>` : ''

  write(
    path.join(ROOT, 'preview.html'),
    `<!doctype html><meta charset="utf-8"><title>Icons</title><style>body{font:11px system-ui;margin:24px;color:#092e24;background:#fbfaf5}main{display:grid;grid-template-columns:repeat(auto-fill,minmax(96px,1fr));gap:8px}figure{margin:0;display:grid;justify-items:center;gap:6px;padding:12px 4px;border-radius:6px;background:#f1efe6}figcaption{text-align:center;overflow-wrap:anywhere}@media (prefers-color-scheme:dark){body{color:#f1efe6;background:#14201c;--icon-fill:#092e24}figure{background:#1d2c27}}h2{font-size:13px;margin:24px 0 8px}.levels{display:flex;flex-wrap:wrap;gap:8px}.levels table{border-collapse:collapse;border-radius:6px;padding:8px}.levels .light{color:#092e24;background:#f1efe6;--icon-fill:#f1efe6}.levels .dark{color:#f1efe6;background:#1d2c27;--icon-fill:#1d2c27}.levels th{font-weight:400;text-align:left;padding:8px 12px}.levels td{padding:8px 12px}.levels td svg{vertical-align:middle;margin-right:8px}</style>${levelSection}<main>\n${cells}\n</main>\n`,
  )

  const count = Object.keys(icons).length
  console.log(`Built ${count} icons in ${Date.now() - started}ms`)
  const withParts = Object.entries(parts).map(([key, list]) => `${key} (${list.join(', ')})`)
  if (withParts.length) console.log(`Moving parts: ${withParts.join(', ')}`)
  if (transformed.length) console.warn(`Parts with their own transform, which an animation would replace: ${transformed.join(', ')}`)
  if (empty.length) console.warn(`Left out, nothing visible (art inside Keylines?): ${empty.join(', ')}`)
  if (skipped.length) console.log(`Skipped (not variant/size/name): ${skipped.join(', ')}`)
}

build()

if (process.argv.includes('--watch')) {
  let timer
  console.log(`Watching ${path.relative(process.cwd(), SOURCE) || 'source'}`)
  fs.watch(SOURCE, { recursive: true }, () => {
    clearTimeout(timer)
    timer = setTimeout(() => {
      try { build() } catch (error) { console.error(error.message) }
    }, 200)
  })
}
