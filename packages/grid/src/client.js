// Grid: rearrange a page's layout in the browser, then hand the changes to whoever writes the source.
// Everything it does is a change to the live page, kept in `record`, which `summarise` turns into the handover
import { describe, summarise } from './changes.js'
import { enclosed } from './box.js'
import { formatTemplate, linePosition, linesOf, nearestLine, nearestTrack, parseTemplate, placement, placeTracks, withCount, fromLine } from './grid.js'
import { gapSteps, gapValue } from './spacing.js'
import sheet from 'virtual:grid-panel-styles'
import { createPanel } from './panel.jsx'
import { blocksOf, builtIn, compoundTracks, fetchSite, modulesOf, readSaved, spans, twelfths, writeSaved } from './presets.js'
import { OPEN, isMac, page, readShortcut, storeKey } from './shared.js'
import { overlayStyles, styles } from './styles.js'

const COLUMNS = 'grid-template-columns'
const ROWS = 'grid-template-rows'
const FRACTION = 'minmax(0, 1fr)'
const REPLACED = /^(img|svg|video|canvas|picture|iframe|input|button|select|textarea|object|embed)$/
const px = (value) => parseFloat(value) || 0
const CORNER = 'parchment-grid-corner'
const COLLAPSED = 'parchment-grid-collapsed'
const clamp = (value, low, high) => Math.min(Math.max(value, low), high)
const snapshotText = (saved) => JSON.stringify(saved.map(([, , values]) => [...values]))
const isWholeNumber = (value) => /^-?\d+$/.test(value)
const hasLooseText = (wrapper) => [...wrapper.childNodes].some((node) => node.nodeType === 3 && node.data.trim())
const holdsText = (element) => [...element.childNodes].some((node) => node.nodeType === 3 && node.data.trim())
const innerWidthOf = (box) => box.clientWidth - px(getComputedStyle(box).paddingLeft) - px(getComputedStyle(box).paddingRight)
const parseFraction = (size) => /^(?:minmax\(0(?:px)?,\s*)?(\d*\.?\d+)fr\)?$/.exec(size ?? '')?.[1]
const rectOf = (node) => node.getBoundingClientRect()
const gripInset = (size) => Math.max(size / 2, 7)
const trackMidpoint = (tracks, index) => (tracks[index - 1].end + tracks[index].start) / 2
const cssLength = (value) => (typeof value === 'number' ? `${value}px` : value)
// Shift, ⌘ or Ctrl held, a press draws a box rather than grabbing what's under it
const boxing = (event) => event.shiftKey || event.metaKey || event.ctrlKey
const announce = () => window.parchmentGrid && dispatchEvent(new CustomEvent('grid:change'))

const childOf = (ancestor, element) => {
  while (element.parentElement !== ancestor) element = element.parentElement
  return element
}

// Tailwind's breakpoints, or the site's own where it has set them, as the width each starts at
const breakpoints = () => {
  const rootStyle = getComputedStyle(document.documentElement)
  const widths = { base: 0 }
  for (const [name, rem] of [['sm', 40], ['md', 48], ['lg', 64], ['xl', 80], ['2xl', 96]]) {
    const own = rootStyle.getPropertyValue(`--breakpoint-${name}`).trim()
    widths[name] = Math.round(own.endsWith('px') ? px(own) : (px(own) || rem) * px(rootStyle.fontSize))
  }
  return widths
}

function linesIn(item, grid) {
  const style = getComputedStyle(item)
  const rect = item.getBoundingClientRect()
  return {
    columns: linesOf(grid.columns.tracks, {
      start: style.gridColumnStart,
      end: style.gridColumnEnd,
      from: rect.left - px(style.marginLeft),
      to: rect.right + px(style.marginRight),
    }),
    rows: linesOf(grid.rows.tracks, {
      start: style.gridRowStart,
      end: style.gridRowEnd,
      from: rect.top - px(style.marginTop),
      to: rect.bottom + px(style.marginBottom),
    }),
  }
}

// Whether an element's box takes in a point
function holds(element, x, y) {
  const rect = element.getBoundingClientRect()
  return rect.width > 0 && rect.height > 0 && x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom
}

function geometry(element) {
  const style = getComputedStyle(element)
  if (!/grid(-lanes)?$/.test(style.display)) return null
  const rect = element.getBoundingClientRect()
  const left = rect.left + px(style.borderLeftWidth) + px(style.paddingLeft)
  const top = rect.top + px(style.borderTopWidth) + px(style.paddingTop)
  const width = element.clientWidth - px(style.paddingLeft) - px(style.paddingRight)
  const height = element.clientHeight - px(style.paddingTop) - px(style.paddingBottom)
  const axis = (name, trackTemplate, gap, origin, extent, distribute) => {
    if (trackTemplate.startsWith('subgrid')) {
      const outer = element.parentElement && geometry(element.parentElement)
      if (outer?.[name].tracks.length) {
        const lines = linesIn(element, outer)[name]
        return { tracks: outer[name].tracks.slice(lines.start - 1, lines.end - 1), names: outer[name].names.slice(lines.start - 1, lines.end), subgrid: true }
      }
    }
    const parsed = parseTemplate(trackTemplate) ?? { sizes: [], names: [[]] }
    const between = gap.endsWith('%') ? (extent * px(gap)) / 100 : px(gap)
    return { tracks: placeTracks(parsed.sizes.map(px), { start: origin, extent, gap: between, distribute }), names: parsed.names, subgrid: false }
  }
  return {
    element,
    left,
    top,
    width,
    height,
    columns: axis('columns', style.gridTemplateColumns, style.columnGap, left, width, style.justifyContent),
    rows: axis('rows', style.gridTemplateRows, style.rowGap, top, height, style.alignContent),
    // Masonry stacks its items down each column, so they've no rows to be placed on
    lanes: style.display.endsWith('grid-lanes'),
  }
}

// What a stylesheet gives a property, as it was written. Computed tracks are in pixels, which is no use to edit.
// The last rule that matches wins, which is right for utility classes and close enough for the rest
function authored(element, property) {
  if (element.style.getPropertyValue(property)) return element.style.getPropertyValue(property)
  let found = ''
  const visit = (rules) => {
    for (const rule of rules) {
      try {
        if (rule instanceof CSSStyleRule) {
          const value = rule.style.getPropertyValue(property)
          if (value && element.matches(rule.selectorText)) found = value
        } else if (rule instanceof CSSMediaRule && !matchMedia(rule.conditionText).matches) continue
        if (rule.cssRules?.length) visit(rule.cssRules)
      } catch {}
    }
  }
  for (const styleSheet of document.styleSheets) {
    try {
      visit(styleSheet.cssRules)
    } catch {}
  }
  return found
}

// What's dragged follows the pointer, though the page has it wherever it would land. `hold` shifts it there
// without changing the layout, and `settle` lets it slide into the place it ends up
function lift(element) {
  const kept = ['translate', 'transition', 'opacity', 'z-index', 'position'].map((property) => [property, element.style.getPropertyValue(property)])
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches
  const clear = () => {
    for (const [property, value] of kept) {
      if (value) element.style.setProperty(property, value)
      else element.style.removeProperty(property)
    }
    if (!element.getAttribute('style')) element.removeAttribute('style')
  }
  return {
    // Where it sits in the layout, without the shift
    landed() {
      element.style.translate = 'none'
      return element.getBoundingClientRect()
    },
    hold(left, top) {
      const rect = this.landed()
      Object.assign(element.style, { translate: `${left - rect.left}px ${top - rect.top}px`, opacity: '0.85', transition: 'none' })
      if (getComputedStyle(element).position === 'static') element.style.position = 'relative'
      element.style.zIndex = '2147483000'
      return rect
    },
    settle() {
      const from = element.getBoundingClientRect()
      const to = this.landed()
      if (still || (from.left === to.left && from.top === to.top)) return clear()
      element.style.translate = `${from.left - to.left}px ${from.top - to.top}px`
      element.getBoundingClientRect()
      Object.assign(element.style, { transition: 'translate 0.16s ease-out', translate: '0px 0px', opacity: '' })
      setTimeout(clear, 180)
    },
  }
}

// A page's elements, as a few characters to tell one page from another by, rather than the 200,000 they come to
function digest(text) {
  let hash = 5381
  for (let index = 0; index < text.length; index++) hash = ((hash * 33) ^ text.charCodeAt(index)) >>> 0
  return `${text.length.toString(36)}-${hash.toString(36)}`
}

// The page's <main>: the outermost one that's shown, as only one should be, or the body where there's none
function findMain() {
  const shown = [...document.querySelectorAll('main')].filter((main) => !main.hidden && main.getClientRects().length)
  return shown.find((main) => !shown.some((other) => other !== main && other.contains(main))) ?? document.body
}

function h(tag, properties = {}, ...children) {
  const node = document.createElement(tag)
  for (const [key, value] of Object.entries(properties)) {
    if (key.startsWith('on')) node.addEventListener(key.slice(2), value)
    else if (value === true) node.setAttribute(key, '')
    else if (value !== false && value != null) node.setAttribute(key, value)
  }
  node.append(...children.flat().filter((child) => child != null && child !== false))
  return node
}

/**
 * The tool itself, which the loader fetches and starts once, when Grid is first wanted, and hands on from
 * window.parchmentGrid. It takes what `mount` was given
 */
export function start({ launcher = true, shortcut = 'alt+g', presets, onToggle } = {}) {
  const keys = readShortcut(shortcut)

  const state = { on: false, selected: [], hover: null, press: null, drag: null, indicator: null, note: null, landing: null, tap: null, touch: matchMedia('(pointer: coarse)').matches, several: false, spacing: false, collapsed: localStorage.getItem(COLLAPSED) === 'true', paused: false, drawing: false, box: null, from: 'base', file: '' }
  const record = { styles: new Map(), groups: new Set(), copies: new Map(), added: new Map(), removed: [], deleted: [], moved: new Map() }
  const history = { done: [], undone: [], batch: null }

  const host = h('div', { 'data-parchment-grid': true })
  const root = host.attachShadow({ mode: 'open' })
  // What's drawn over the page is in a host of its own that sits on the document rather than the window, so it
  // scrolls with the page, in step, with nothing to redraw. It's clipped to the page, so it adds no scrolling
  const overlay = h('div', { 'data-parchment-grid-overlay': true })
  const overlayRoot = overlay.attachShadow({ mode: 'open' })
  const overlaySheet = new CSSStyleSheet()
  overlaySheet.replaceSync(`${sheet}\n${styles}\n${overlayStyles}`)
  overlayRoot.adoptedStyleSheets = [overlaySheet]
  const layer = h('div', { class: 'layer' })
  overlayRoot.append(layer)
  const isOurs = (node) => node === host || node === overlay
  const panel = h('div', { class: 'panel', hidden: true })
  const naming = h('input', { class: 'naming', hidden: true, 'aria-label': 'Line name', placeholder: 'Line name' })
  const open = h('div', { class: 'launcher', hidden: !launcher })
  const floats = h('div', { class: 'floats' })
  // Loupe's sheet, made ready for a shadow root as it's built (panel-css.js), so nothing of it goes on the page
  root.append(h('style', {}, sheet), h('style', {}, styles), naming, panel, open, floats)
  const draw = createPanel({ panel, opener: open, floats })

  const ours = (event) => event.composedPath().some((node) => isOurs(node) || /^(astro-dev-toolbar|vite-error-overlay)$/.test(node.localName ?? ''))

  // ——— Styles: what Grid set on each element, and what its style attribute held before

  // What's set goes in the layer for the breakpoint chosen in the panel, unless the window is narrower than it
  const active = () => (breakpoints()[state.from] <= innerWidth ? state.from : 'base')

  function entry(element) {
    if (!record.styles.has(element)) record.styles.set(element, { original: new Map(), layers: new Map() })
    return record.styles.get(element)
  }

  function layerOf(element, name) {
    const { layers } = entry(element)
    if (!layers.has(name)) layers.set(name, new Map())
    return layers.get(name)
  }

  // What an element has at this width: the widest layer that sets it and has begun
  function composed(element, property) {
    const layers = record.styles.get(element)?.layers
    let value = ''
    if (layers) for (const [name, from] of Object.entries(breakpoints())) if (from <= innerWidth && layers.get(name)?.get(property)) value = layers.get(name).get(property)
    return value
  }

  function show(element, property) {
    const { original } = entry(element)
    if (!original.has(property)) original.set(property, element.style.getPropertyValue(property))
    const value = composed(element, property) || original.get(property)
    element.style.removeProperty(property)
    if (value) element.style.setProperty(property, value)
    // Where the browser can't lay out masonry yet, it's shown as the grid it falls back to
    if (value && !element.style.getPropertyValue(property) && value.endsWith('grid-lanes')) element.style.setProperty(property, value.replace('-lanes', ''))
    else if (!element.getAttribute('style')) element.removeAttribute('style')
  }

  function write(element, property, value, name = active()) {
    const { original } = entry(element)
    if (!original.has(property)) original.set(property, element.style.getPropertyValue(property))
    const targetLayer = layerOf(element, name)
    if (value) targetLayer.set(property, value)
    else targetLayer.delete(property)
    show(element, property)
  }

  // The same, but a value that changes nothing is left out, so going back to how an element was leaves no change
  function assign(element, property, value) {
    write(element, property, value)
    if (!value) return
    const applied = getComputedStyle(element).getPropertyValue(property)
    write(element, property, '')
    if (getComputedStyle(element).getPropertyValue(property) !== applied) write(element, property, value)
  }

  const snapshot = (elements) => elements.map((element) => [element, active(), new Map(layerOf(element, active()))])
  const restore = (saved) => {
    for (const [element, name, values] of saved) {
      for (const property of new Set([...layerOf(element, name).keys(), ...values.keys()])) write(element, property, values.get(property) ?? '', name)
    }
  }

  // A layer begins or ends as the window crosses its breakpoint
  addEventListener('resize', () => {
    for (const [element, { layers }] of record.styles) {
      for (const property of new Set([...layers.values()].flatMap((values) => [...values.keys()]))) show(element, property)
    }
    render()
  })

  const report = () => summarise(record, { path: page(), width: innerWidth, breakpoints: breakpoints() })

  // ——— History

  function push(entryStep) {
    if (history.batch) return history.batch.push(entryStep)
    history.done.push(entryStep)
    history.undone = []
    save()
  }

  function batch(run) {
    // Inside another, its steps are that one's
    if (history.batch) return run()
    const steps = (history.batch = [])
    try {
      run()
    } finally {
      history.batch = null
    }
    if (!steps.length) return
    push({ undo: () => steps.toReversed().forEach((item) => item.undo()), redo: () => steps.forEach((item) => item.redo()) })
  }

  function commit(before) {
    const after = snapshot(before.map(([element]) => element))
    if (snapshotText(before) !== snapshotText(after)) push({ undo: () => restore(before), redo: () => restore(after) })
  }

  function change(elements, run) {
    const before = snapshot(elements)
    run()
    refit(elements)
    commit(before)
    render()
  }

  function step(from, to, action) {
    const last = from.pop()
    if (!last) return
    last[action]()
    to.push(last)
    save()
    select(state.selected.filter((element) => element.isConnected))
  }
  const undo = () => step(history.done, history.undone, 'undo')
  const redo = () => step(history.undone, history.done, 'redo')

  // ——— Grids: where the tracks are, and which lines an item is between

  function place(item, grid, lines) {
    if (lines.columns) write(item, 'grid-column', placement(grid.columns.names, lines.columns.start, lines.columns.end))
    if (lines.rows && !grid.lanes) write(item, 'grid-row', placement(grid.rows.names, lines.rows.start, lines.rows.end))
  }

  // Gives every item the place it has now. An item the browser placed moves when another is put in its way, so
  // before one is moved by hand they all hold still, and can then overlap
  function pin(grid) {
    const loose = [...grid.element.children].filter((child) => {
      const style = getComputedStyle(child)
      return style.display !== 'none' && !/^(absolute|fixed)$/.test(style.position) && !(isWholeNumber(style.gridColumnStart) && isWholeNumber(style.gridRowStart))
    })
    const lines = loose.map((child) => linesIn(child, grid))
    loose.forEach((child, index) => place(child, grid, lines[index]))
  }

  // A track list to change a line at a time. One the browser can't hand over as written, such as auto-fill, comes
  // from what it resolved to instead: even columns as fractions, rows as auto
  function template(element, property) {
    const parsed = parseTemplate(composed(element, property) || authored(element, property))
    if (parsed?.sizes.length) return parsed
    const resolved = parseTemplate(getComputedStyle(element).getPropertyValue(property)) ?? { sizes: [], names: [[]] }
    const even = resolved.sizes.length > 1 && resolved.sizes.every((size) => Math.abs(px(size) - px(resolved.sizes[0])) < 0.5)
    return { sizes: resolved.sizes.map((size) => (property === ROWS ? 'auto' : even ? FRACTION : size)), names: resolved.names }
  }

  // ——— Selection

  function pick(node) {
    if (!(node instanceof Element) || isOurs(node) || node.closest('astro-dev-toolbar, vite-error-overlay')) return null
    let element = node
    while (element.ownerSVGElement) element = element.ownerSVGElement
    while (element.parentElement && getComputedStyle(element).display === 'inline' && !REPLACED.test(element.localName)) element = element.parentElement
    return element === document.documentElement ? document.body : element
  }

  // What's under a point, by where things are drawn. A link stretched over its card, by a ::after laid over it, takes
  // every press on the card, as does anything over an inert area, so where what was pressed isn't under the point
  // itself, it's found from the nearest element that is, going down through whatever holds the point
  function pickAt(node, x, y) {
    const picked = pick(node)
    if (!picked || picked === document.body || holds(picked, x, y)) return picked
    let element = picked.parentElement
    while (element && element !== document.body && !holds(element, x, y)) element = element.parentElement
    if (!element) return picked
    for (;;) {
      const inner = [...element.children].findLast((child) => !isOurs(child) && holds(child, x, y))
      if (!inner) break
      element = inner
    }
    return pick(element)
  }

  // A click stays at the level of what's selected: on something beside it, or on whatever holds the pointer among
  // its siblings. Clicking inside what's selected goes one level in. With nothing selected, it's the element itself
  function resolve(target) {
    const inside = state.selected.find((element) => element.contains(target))
    if (inside) return inside === target ? inside : childOf(inside, target)
    const scope = state.selected.at(-1)?.parentElement
    return scope && scope !== target && scope.contains(target) ? childOf(scope, target) : target
  }

  function select(elements) {
    // Padding and gaps are dragged one element at a time, so choosing another puts its columns back
    if (elements.at(-1) !== state.selected.at(-1)) state.spacing = false
    state.selected = elements
    render()
  }

  const label = (element) => (record.groups.has(element) ? 'group' : record.copies.has(element) ? `${element.localName} copy` : element.localName + (element.classList[0] ? `.${element.classList[0]}` : ''))

  // ——— Structure: grouping, ungrouping and moving

  // Where every element stood before anything was moved, read the first time something is: its neighbours, to tell
  // later whether it has really moved, and its path down from the body, to find it again after a reload
  const origins = new Map()
  function stamp() {
    if (origins.size) return
    const visit = (parent, path) => {
      const children = [...parent.children].filter((child) => !isOurs(child))
      children.forEach((child, index) => {
        origins.set(child, { id: `${path}/${index}`, parent, next: children[index + 1] ?? null, previous: children[index - 1] ?? null })
        signature += child.localName + child.className
        visit(child, `${path}/${index}`)
      })
    }
    origins.set(document.body, { id: '' })
    visit(document.body, '')
  }
  let signature = ''

  // ——— Keeping changes through a reload, and in a file for an agent

  const idOf = (element, made) => origins.get(element)?.id ?? (made.has(element) ? `n${[...made.keys()].indexOf(element)}` : null)

  // The page as it now differs from how it began: what was made, the children of every parent whose children
  // changed, what was taken out, and the styles. Enough to do it all again on the same page
  function save() {
    const { count, text } = report()
    try {
      if (!history.done.length || !count) sessionStorage.removeItem(storeKey())
      else {
        stamp()
        const made = new Map([...[...record.groups].map((node) => [node, { kind: 'div' }]), ...[...record.copies].map(([node, source]) => [node, { kind: 'copy', source, html: node.outerHTML }]), ...[...record.added].map(([node, kind]) => [node, { kind }])].filter(([node]) => node.isConnected))
        const childrenOf = (parent) => [...parent.children].filter((child) => !isOurs(child))
        const parents = new Map([...origins].filter(([, origin]) => origin.parent).map(([, origin]) => [origin.parent, null]))
        for (const node of made.keys()) parents.set(node, null)
        const layouts = []
        for (const parent of parents.keys()) {
          const now = childrenOf(parent).map((child) => idOf(child, made))
          const began = [...origins].filter(([, origin]) => origin.parent === parent).map(([, origin]) => origin.id)
          if (now.join() !== began.join() && !now.includes(null)) layouts.push([idOf(parent, made), now])
        }
        const gone = (list) => list.filter(({ element }) => !element.isConnected && origins.has(element)).map(({ element, described }) => ({ id: origins.get(element).id, described }))
        sessionStorage.setItem(
          storeKey(),
          JSON.stringify({
            signature: digest(signature),
            made: [...made.values()],
            layouts,
            removed: gone(record.removed),
            deleted: gone(record.deleted),
            moved: [...record.moved.keys()].map((element) => origins.get(element)?.id).filter(Boolean),
            styles: [...record.styles].map(([element, { layers }]) => [idOf(element, made), [...layers].map(([name, values]) => [name, [...values]])]).filter(([id]) => id !== null),
          }),
        )
      }
    } catch {}
    announce()
    if (state.file) fetch('/__grid', { method: 'POST', body: count ? text : '' }).catch(() => {})
  }

  // After a reload, the saved changes are made again as one step, which Undo and Reset take back like any other.
  // On a page that isn't the one they were made on, as once an agent has put them in the source, they're let go
  function resume() {
    let saved
    try {
      saved = JSON.parse(sessionStorage.getItem(storeKey()))
    } catch {}
    if (!saved) return
    stamp()
    if (saved.signature !== digest(signature)) {
      sessionStorage.removeItem(storeKey())
      return say('The page has changed, so the earlier changes were let go')
    }
    const byId = new Map([...origins].map(([element, origin]) => [origin.id, element]))
    const made = saved.made.map(({ kind, html, source }, index) => {
      const holder = document.createElement('template')
      holder.innerHTML = kind === 'copy' ? html : kind === 'section' ? '<section data-grid-new></section>' : kind === 'cell' ? '<div data-grid-new></div>' : '<div></div>'
      const node = holder.content.firstElementChild
      byId.set(`n${index}`, node)
      return [node, kind, source]
    })
    const began = saved.layouts.map(([id]) => [byId.get(id), [...(byId.get(id)?.children ?? [])].filter((child) => !isOurs(child))])
    const out = (list) => list.map(({ id, described }) => ({ element: byId.get(id), parent: origins.get(byId.get(id)).parent, described }))
    const [removed, deleted] = [out(saved.removed), out(saved.deleted)]
    const redoResume = () => {
      for (const [node, kind, source] of made) {
        if (kind === 'copy') record.copies.set(node, source)
        else if (kind === 'section' || kind === 'cell') record.added.set(node, kind)
        else record.groups.add(node)
      }
      for (const [id, children] of saved.layouts) byId.get(id).append(...children.map((child) => byId.get(child)))
      for (const { element } of [...removed, ...deleted]) element.remove()
      record.removed.push(...removed)
      record.deleted.push(...deleted)
      for (const id of saved.moved) record.moved.set(byId.get(id), origins.get(byId.get(id)))
      for (const [id, layers] of saved.styles) for (const [name, values] of layers) for (const [property, value] of values) write(byId.get(id), property, value, name)
    }
    const undoResume = () => {
      for (const [id, layers] of saved.styles) for (const [name, values] of layers) for (const [property] of values) write(byId.get(id), property, '', name)
      for (const [parent, children] of began) if (origins.has(parent)) parent.append(...children)
      for (const [node, kind] of made) {
        node.remove()
        if (kind === 'copy') record.copies.delete(node)
        else if (kind === 'section' || kind === 'cell') record.added.delete(node)
        else record.groups.delete(node)
      }
      for (const list of [record.removed, record.deleted]) list.length = 0
      for (const id of saved.moved) record.moved.delete(byId.get(id))
    }
    redoResume()
    history.done.push({ undo: undoResume, redo: redoResume })
  }

  function group() {
    const elements = state.selected.toSorted((first, second) => (first.compareDocumentPosition(second) & 4 ? -1 : 1))
    const parent = elements[0]?.parentElement
    if (!parent || elements.includes(document.body) || elements.some((element) => element.parentElement !== parent)) {
      return say('Elements need the same parent to be grouped')
    }
    stamp()
    const wrapper = document.createElement('div')
    const places = elements.map((element) => element.nextSibling)
    const outer = geometry(parent)
    const lines = outer && elements.map((element) => linesIn(element, outer))
    const apply = () => {
      parent.insertBefore(wrapper, elements[0])
      wrapper.append(...elements)
      record.groups.add(wrapper)
    }
    batch(() => {
      // In a grid the group takes the room its elements had between them, and they let go of their own places
      const before = snapshot([wrapper, ...elements])
      apply()
      let subgrid = false
      if (outer) {
        const span = (axis) => ({ start: Math.min(...lines.map((line) => line[axis].start)), end: Math.max(...lines.map((line) => line[axis].end)) })
        const columns = span('columns')
        const rows = elements.some((element) => composed(element, 'grid-row')) ? span('rows') : null
        place(wrapper, outer, { columns, rows })
        for (const element of elements) {
          write(element, 'grid-column', '')
          write(element, 'grid-row', '')
        }
        // Across more than one column the group is a subgrid, so what's in it keeps the columns it had, and the rows
        // where it was placed on them. Its rows keep the grid's gap, so nothing moves
        subgrid = columns.end - columns.start > 1
        if (subgrid) {
          const ownRows = rows && rows.end - rows.start > 1
          write(wrapper, 'display', 'grid')
          write(wrapper, COLUMNS, 'subgrid')
          if (ownRows) write(wrapper, ROWS, 'subgrid')
          else if (px(getComputedStyle(parent).rowGap)) write(wrapper, 'row-gap', getComputedStyle(parent).rowGap)
          const inner = geometry(wrapper)
          elements.forEach((element, index) => {
            place(element, inner, { columns: fromLine(lines[index].columns, columns.start), rows: ownRows ? fromLine(lines[index].rows, rows.start) : null })
          })
        }
      }
      // Anywhere else it's a grid of one column and one row, a start with no bias that's laid out from there
      if (!subgrid) {
        write(wrapper, 'display', 'grid')
        write(wrapper, COLUMNS, FRACTION)
      }
      push({
        undo: () => {
          for (let index = elements.length - 1; index >= 0; index--) parent.insertBefore(elements[index], places[index])
          wrapper.remove()
          record.groups.delete(wrapper)
        },
        redo: apply,
      })
      commit(before)
    })
    select([wrapper])
  }

  function ungroup() {
    const wrappers = state.selected.filter((element) => element !== document.body && element.parentElement && element.children.length)
    if (!wrappers.length) return say('Nothing here to ungroup')
    if (wrappers.some(hasLooseText)) return say('Text of its own would be left loose')
    const freed = []
    stamp()
    batch(() => {
      for (const wrapper of wrappers) {
        const parent = wrapper.parentElement
        const next = wrapper.nextSibling
        const inside = [...wrapper.childNodes]
        const children = [...wrapper.children]
        const added = record.groups.has(wrapper)
        const removal = { element: wrapper, parent, described: describe(wrapper, isNew) }
        // In a grid each one takes the group's columns, or keeps its own lines where the group passed the grid's
        // on as a subgrid. Outside one, a place on the group's grid means nothing
        const outer = geometry(parent)
        const inner = geometry(wrapper)
        const held = outer && linesIn(wrapper, outer)
        // A group the grid placed for itself holds one cell, which its children would share, so they span every column
        const loose = outer && ['gridColumnStart', 'gridColumnEnd'].every((side) => getComputedStyle(wrapper)[side] === 'auto')
        const places = children.map((child) => {
          if (!outer) return null
          const own = inner && linesIn(child, inner)
          const shift = (axis) => ({ start: own[axis].start + held[axis].start - 1, end: own[axis].end + held[axis].start - 1 })
          return { columns: inner?.columns.subgrid ? shift('columns') : held.columns, rows: inner?.rows.subgrid ? shift('rows') : null }
        })
        const before = snapshot(children)
        const apply = () => {
          for (const node of inside) parent.insertBefore(node, wrapper)
          wrapper.remove()
          if (added) record.groups.delete(wrapper)
          else record.removed.push(removal)
        }
        apply()
        children.forEach((child, index) => {
          for (const property of ['grid-column', 'grid-row']) write(child, property, '')
          if (places[index]) place(child, outer, places[index])
          if (loose && !inner?.columns.subgrid) write(child, 'grid-column', '1 / -1')
        })
        push({
          undo: () => {
            parent.insertBefore(wrapper, next)
            wrapper.append(...inside)
            if (added) record.groups.add(wrapper)
            else record.removed.splice(record.removed.indexOf(removal), 1)
          },
          redo: apply,
        })
        commit(before)
        freed.push(...children)
      }
    })
    select(freed)
  }

  // Takes away every wrapper inside what's selected, or the whole page, innermost first, so what they held can be
  // grouped afresh. A wrapper is a div that holds elements and no words of its own. It's one step to undo
  function explode() {
    const scope = state.selected.length === 1 ? state.selected[0] : document.body
    const wrappers = [...scope.querySelectorAll('div')].filter((element) => element.children.length && !hasLooseText(element) && !element.contains(host)).toReversed()
    if (!wrappers.length) return say('Nothing in it to explode')
    batch(() => {
      state.selected = wrappers
      ungroup()
    })
    select(scope === document.body ? [] : [scope])
  }

  // Puts an element before another, in its own parent or a different one. A place on the grid it leaves means
  // nothing where it's going, and in a grid it arrives across every column, as a new grid's children start
  function move(element, before, parent = element.parentElement) {
    const from = element.parentElement
    const was = element.nextSibling
    if (parent === from && (before === element || before === element.nextElementSibling)) return
    stamp()
    if (!record.moved.has(element)) record.moved.set(element, origins.get(element) ?? { next: element.nextElementSibling, previous: element.previousElementSibling })
    const apply = () => parent.insertBefore(element, before)
    batch(() => {
      const saved = snapshot([element])
      apply()
      if (parent !== from) {
        for (const property of ['grid-column', 'grid-row']) write(element, property, '')
        if (geometry(parent)) write(element, 'grid-column', '1 / -1')
      }
      push({ undo: () => from.insertBefore(element, was), redo: apply })
      commit(saved)
    })
  }

  const isNew = (element) => record.groups.has(element) || record.copies.has(element) || record.added.has(element)

  function duplicate() {
    const sources = state.selected.filter((element) => element !== document.body && element.parentElement)
    if (!sources.length) return say('Select something to duplicate')
    const copies = []
    stamp()
    batch(() => {
      for (const source of sources) {
        const clone = source.cloneNode(true)
        const apply = () => {
          source.after(clone)
          record.copies.set(clone, describe(source, isNew))
        }
        apply()
        push({
          undo: () => {
            clone.remove()
            record.copies.delete(clone)
          },
          redo: apply,
        })
        copies.push(clone)
      }
    })
    select(copies)
  }

  // ——— New sections

  // What to put a new section before: of the places between the container's children, and before and after them
  // all, the one nearest the middle of the window. Null puts it at the end, as it does in an empty container
  function spot(parent) {
    const children = [...parent.children].filter((child) => !isOurs(child) && child.getClientRects().length && !/^(script|style|template|link)$/.test(child.localName))
    if (!children.length) return null
    const rects = children.map(rectOf)
    const edges = [rects[0].top, ...rects.slice(1).map((rect, index) => (rects[index].bottom + rect.top) / 2), rects.at(-1).bottom]
    const middle = innerHeight / 2
    const nearest = edges.reduce((best, edge, index) => (Math.abs(edge - middle) < Math.abs(edges[best] - middle) ? index : best), 0)
    return nearest < children.length ? children[nearest] : children.at(-1).nextSibling
  }

  // A new <section> in view, holding a <div> for each of a preset's cells. In a grid it spans every column as a
  // subgrid, so what goes in it lines up with the rest of the page. Anywhere else it's a grid of its own, twelve
  // columns for a preset's cells or one for an empty section, as a new group is. A modular grid is always its own,
  // as its modules needn't fit the page's columns: square, with the page's gap each way, for what's put in to span.
  // A block of several modules keeps their shape, near enough, as the gaps between them aren't counted. A compound
  // grid is its own too, with no cells, as what goes in it is placed on its lines
  function insert(preset = {}) {
    const modules = modulesOf(preset)
    const cells = modules || preset.compound ? [] : (preset.cells ?? [])
    const parent = findMain()
    const before = spot(parent)
    const section = h('section', { 'data-grid-new': true })
    const blocks = modules ? blocksOf(preset) : []
    const made = Array.from({ length: modules ? blocks.length : cells.length }, () => h('div', { 'data-grid-new': true }))
    const outer = geometry(parent)
    const count = outer ? outer.columns.tracks.length : 0
    stamp()
    const apply = () => {
      parent.insertBefore(section, before)
      section.append(...made)
      record.added.set(section, 'section')
      for (const cell of made) record.added.set(cell, 'cell')
    }
    batch(() => {
      const saved = snapshot([section, ...made])
      apply()
      if (outer) write(section, 'grid-column', '1 / -1')
      write(section, 'display', 'grid')
      if (preset.compound) {
        write(section, COLUMNS, compoundTracks(preset.compound).map((track) => `minmax(0, ${track}fr)`).join(' '))
      } else if (modules) {
        write(section, COLUMNS, `repeat(${modules[0]}, minmax(0, 1fr))`)
        const gap = getComputedStyle(parent).columnGap
        if (px(gap)) write(section, 'gap', gap)
        if (blocks.some(([wide, tall]) => wide > 1 || tall > 1)) write(section, 'grid-auto-flow', 'dense')
        made.forEach((cell, index) => {
          const [wide, tall] = blocks[index]
          if (wide > 1) write(cell, 'grid-column', `span ${wide}`)
          if (tall > 1) write(cell, 'grid-row', `span ${tall}`)
          write(cell, 'aspect-ratio', wide === tall ? '1' : `${wide} / ${tall}`)
        })
      } else if (count > 1) {
        write(section, COLUMNS, 'subgrid')
        if (px(getComputedStyle(parent).rowGap)) write(section, 'row-gap', getComputedStyle(parent).rowGap)
      } else write(section, COLUMNS, cells.length ? 'repeat(12, minmax(0, 1fr))' : FRACTION)
      const widths = spans(cells, count > 1 ? count : 12)
      if (!modules) made.forEach((cell, index) => write(cell, 'grid-column', `span ${widths[index]}`))
      push({
        undo: () => {
          section.remove()
          for (const node of [section, ...made]) record.added.delete(node)
        },
        redo: apply,
      })
      commit(saved)
    })
    section.scrollIntoView({ block: 'nearest', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
    select([section])
  }

  // The selected grid's children as a preset, by the columns each spans
  function presetOf(element) {
    const grid = element && geometry(element)
    const children = grid ? [...element.children].filter((child) => child.getClientRects().length) : []
    if (!children.length) return null
    return twelfths(
      children.map((child) => {
        const { columns } = linesIn(child, grid)
        return columns.end - columns.start
      }),
      grid.columns.tracks.length,
    )
  }

  // A new section or cell holds nothing yet, so it's given room to be seen and chosen. It's Grid's, not a change
  const placeholder = new CSSStyleSheet()
  // While Grid has the page, a long press on a link or an image selects it rather than opening the phone's preview
  placeholder.replaceSync('[data-grid-new]:empty { min-block-size: 6rem; background: color-mix(in oklab, currentColor 6%, transparent) } [data-grid-live] { -webkit-touch-callout: none }')
  const holdPage = () => document.documentElement.toggleAttribute('data-grid-live', state.on && !state.paused)
  document.adoptedStyleSheets = [...document.adoptedStyleSheets, placeholder]
  const library = { site: [], own: readSaved() }
  fetchSite(presets).then((list) => {
    library.site = list
    render()
  })

  function remove() {
    const elements = state.selected.filter((element) => element !== document.body && element.parentElement)
    if (!elements.length) return say('Select something to delete')
    if (elements.some((element) => record.groups.has(element))) return say('Ungroup it first, or what it holds goes too')
    stamp()
    batch(() => {
      for (const element of elements) {
        const parent = element.parentElement
        const next = element.nextSibling
        const copied = record.copies.get(element)
        const added = record.added.get(element)
        const deletion = { element, parent, described: describe(element, isNew) }
        const apply = () => {
          element.remove()
          if (copied) record.copies.delete(element)
          else if (added) record.added.delete(element)
          else record.deleted.push(deletion)
        }
        apply()
        push({
          undo: () => {
            parent.insertBefore(element, next)
            if (copied) record.copies.set(element, copied)
            else if (added) record.added.set(element, added)
            else record.deleted.splice(record.deleted.indexOf(deletion), 1)
          },
          redo: apply,
        })
      }
    })
    select([])
  }

  // ——— Layout: what the panel changes

  function setLayout(element, mode) {
    const children = [...element.children]
    change([element, ...children], () => {
      assign(element, 'display', mode)
      if (mode === 'grid') {
        if (authored(element, COLUMNS) && authored(element, COLUMNS) !== 'none') return
        // Inside a grid it takes the columns it lies across, so the two line up. In one column, it gets its own
        write(element, COLUMNS, spansColumns(element) ? 'subgrid' : `repeat(12, ${FRACTION})`)
        // Each element starts across the whole grid, so nothing moves until it's dragged
        spanUnplaced(element)
        return
      }
      for (const property of [COLUMNS, ROWS]) write(element, property, '')
      for (const child of children) for (const property of ['grid-column', 'grid-row']) write(child, property, '')
      if (mode !== 'flex') for (const property of ['flex-direction', 'flex-wrap', 'align-items', 'justify-content', 'gap']) write(element, property, '')
    })
  }

  function spansColumns(element) {
    const outer = element !== document.body && geometry(element.parentElement)
    if (!outer) return false
    const lines = linesIn(element, outer).columns
    return lines.end - lines.start > 1
  }

  // Off, a subgrid falls back to the tracks a stylesheet gives it, or keeps the ones it had as its own, so what's
  // placed on them stays put
  function setSubgrid(element, property, on) {
    change([element], () => {
      if (on) return write(element, property, 'subgrid')
      const { tracks, names } = geometry(element)[property === COLUMNS ? 'columns' : 'rows']
      write(element, property, '')
      const own = authored(element, property)
      if (own && own !== 'none' && !own.startsWith('subgrid')) return
      write(element, property, tracks.length ? formatTemplate({ sizes: tracks.map(() => (property === ROWS ? 'auto' : FRACTION)), names }) : 'none')
    })
  }

  function setLanes(element, on) {
    change([element], () => (on ? write(element, 'display', 'grid-lanes') : assign(element, 'display', 'grid')))
    if (on && !CSS.supports('display', 'grid-lanes')) say('This browser shows masonry as a grid')
  }

  // Elements the grid places itself take one track each. Spread across all of them, they stay as wide as they were
  // A grid item across every column of its grid, from the first line to the last
  function spansAll(element) {
    const grid = element !== document.body && element.parentElement && geometry(element.parentElement)
    if (!grid) return false
    const { columns } = linesIn(element, grid)
    return columns.start === 1 && columns.end === grid.columns.tracks.length + 1
  }

  // Spans every column, or lets the grid place it again
  function setSpansAll(element, on = !spansAll(element)) {
    if (!element.parentElement || !geometry(element.parentElement)) return say('Only an item of a grid spans its columns')
    change([element], () => write(element, 'grid-column', on ? '1 / -1' : ''))
  }

  function spanUnplaced(element) {
    for (const child of element.children) {
      const style = getComputedStyle(child)
      if (style.display === 'none' || style.position === 'absolute' || style.position === 'fixed') continue
      if (style.gridColumnStart === 'auto' && style.gridColumnEnd === 'auto') write(child, 'grid-column', '1 / -1')
    }
  }

  // A grid of one column that gains more keeps what's in it full width
  function widened(element, property, run) {
    const before = property === COLUMNS && geometry(element)
    const single = before && !before.lanes && before.columns.tracks.length <= 1
    change([element, ...element.children], () => {
      run()
      const after = single && geometry(element)
      if (after && after.columns.tracks.length > 1) spanUnplaced(element)
    })
  }

  function setCount(element, property, count) {
    widened(element, property, () => assign(element, property, formatTemplate(withCount(template(element, property), count, property === ROWS ? 'auto' : FRACTION))))
  }

  function setValue(element, property, value) {
    const text = value.trim()
    if (text && !CSS.supports(property, text)) return false
    widened(element, property, () => assign(element, property, text))
  }

  // ——— Type that fills its width

  const fitted = (element) => /c(qi|qw)$|vw$/.test(composed(element, 'font-size'))

  // The size is a share of the nearest container's width, so the type keeps filling it as the page narrows. The
  // parent becomes that container unless something above already is one, or being one would change its own width,
  // as it does for an element sized by what's in it. Then the size is a share of the window's width instead
  function sizeToWidth(element) {
    const parent = element.parentElement
    let container = parent
    while (container && getComputedStyle(container).containerType === 'normal') container = container.parentElement
    if (!container) {
      const width = parent.getBoundingClientRect().width
      write(parent, 'container-type', 'inline-size')
      if (Math.abs(parent.getBoundingClientRect().width - width) > 1) write(parent, 'container-type', '')
      else container = parent
    }
    const basis = container ? innerWidthOf(container) : innerWidth
    const words = document.createRange()
    words.selectNodeContents(element)
    // Twice, as the width of a line doesn't grow quite in step with its size
    for (let pass = 0; pass < 2; pass++) {
      const size = (px(getComputedStyle(element).fontSize) * innerWidthOf(element)) / words.getBoundingClientRect().width
      write(element, 'font-size', `${Math.floor((size / basis) * 10000) / 100}${container ? 'cqi' : 'vw'}`)
    }
  }

  function setFit(element, on) {
    const parent = element.parentElement
    change([element, parent], () => {
      if (on) {
        write(element, 'white-space', 'nowrap')
        return sizeToWidth(element)
      }
      for (const property of ['font-size', 'white-space']) write(element, property, '')
      if (![...parent.children].some(fitted)) write(parent, 'container-type', '')
    })
  }

  // Type that fills its width is sized again when the width it has changes
  function refit(elements) {
    for (const element of elements) if (element.isConnected && fitted(element)) sizeToWidth(element)
  }

  // Dragging a grip changes a gap or one side's padding by steps of the spacing scale. With Alt held it takes the
  // other with it: the gap the other way, or the padding on the opposite side
  function dragSpacing(element, { space, side, axis }, press) {
    const rootStyle = getComputedStyle(document.documentElement)
    const token = rootStyle.getPropertyValue('--spacing').trim()
    const spacingStep = token.endsWith('px') ? px(token) : (px(token) || 0.25) * px(rootStyle.fontSize)
    const opposite = { left: 'right', right: 'left', top: 'bottom', bottom: 'top' }
    const property = space === 'padding' ? `padding-${side}` : axis === 'columns' ? 'column-gap' : 'row-gap'
    const other = space === 'padding' ? `padding-${opposite[side]}` : axis === 'columns' ? 'row-gap' : 'column-gap'
    const along = space === 'padding' ? side === 'left' || side === 'right' : axis === 'columns'
    const initial = px(getComputedStyle(element).getPropertyValue(property))
    const before = snapshot([element])
    const drag = {
      spacing: true,
      sides: [],
      move(event) {
        const moved = (along ? event.clientX - press.x : event.clientY - press.y) * (side === 'right' || side === 'bottom' ? -1 : 1)
        const steps = Math.max(0, Math.round((initial + moved) / spacingStep))
        const value = gapValue(`${steps}`, Boolean(token))
        restore(before)
        write(element, property, value)
        if (event.altKey) write(element, other, value)
        if (space === 'gap') gatherGap(element)
        drag.sides = space === 'padding' ? (event.altKey ? [side, opposite[side]] : [side]) : []
        state.note = { left: event.clientX + 14, top: event.clientY - 14, text: `${steps}` }
      },
      end() {
        state.note = null
        commit(before)
      },
    }
    return drag
  }

  // A gap is kept as the one property, rows then columns, so the panel's field and the list of changes read it whole
  function gatherGap(element) {
    const style = getComputedStyle(element)
    const [rows, columns] = ['row-gap', 'column-gap'].map((property) => composed(element, property) || (style.getPropertyValue(property) === 'normal' ? '0px' : style.getPropertyValue(property)))
    for (const property of ['row-gap', 'column-gap']) write(element, property, '')
    write(element, 'gap', rows === columns ? rows : `${rows} ${columns}`)
  }

  function nameLine(element, axis, line, value) {
    const property = axis === 'columns' ? COLUMNS : ROWS
    const tracks = template(element, property)
    tracks.names[line - 1] = value.trim().split(/\s+/).filter(Boolean)
    const text = formatTemplate(tracks)
    if (!CSS.supports(property, text)) return say('A line can’t take that name')
    change([element], () => assign(element, property, text))
  }

  // An arrow key selects the sibling that lies that way: the nearest one, counting distance to the side double so
  // one straight ahead wins over one that's closer but off to the side
  // ↑ selects the parent and ↓ the first child, as the panel's arrows do. ← and → go to the sibling before or after,
  // passing over what isn't drawn
  function walk(key) {
    const element = state.selected.at(-1)
    if (!element) return
    let next = null
    if (key === 'arrowup') next = element === document.body ? null : element.parentElement
    else if (key === 'arrowdown') next = element.firstElementChild
    else {
      const way = key === 'arrowleft' ? 'previousElementSibling' : 'nextElementSibling'
      next = element === document.body ? null : element[way]
      while (next && (isOurs(next) || !next.getClientRects().length)) next = next[way]
    }
    if (!next || isOurs(next)) return
    next.scrollIntoView({ block: 'nearest' })
    select([next])
  }

  // With Shift an arrow key moves a grid item by a track, and with Alt changes how many it spans. Outside a grid,
  // Shift reorders
  function nudge(key, resize) {
    const element = state.selected.at(-1)
    const parent = element?.parentElement
    if (!parent || element === document.body) return
    const grid = geometry(parent)
    const forward = key === 'arrowright' || key === 'arrowdown'
    if (!grid) {
      if (resize) return
      const before = forward ? element.nextElementSibling?.nextElementSibling ?? null : element.previousElementSibling
      if (before || forward) move(element, before)
      return render()
    }
    const axis = key === 'arrowleft' || key === 'arrowright' ? 'columns' : 'rows'
    const lines = linesIn(element, grid)
    const { start: lineStart, end } = lines[axis]
    const last = grid[axis].tracks.length + (axis === 'rows' ? 2 : 1)
    const by = forward ? 1 : -1
    if (resize) lines[axis] = { start: lineStart, end: clamp(end + by, lineStart + 1, last) }
    else if (lineStart + by >= 1 && end + by <= last) lines[axis] = { start: lineStart + by, end: end + by }
    if (lines[axis].start === lineStart && lines[axis].end === end) return
    change([...parent.children], () => {
      pin(grid)
      place(element, grid, lines)
    })
  }

  // ——— Dragging

  function dragOnGrid(element, press, handle) {
    const grid = geometry(element.parentElement)
    const at = linesIn(element, grid)
    const siblings = [...element.parentElement.children]
    const before = snapshot(siblings)
    let pinned = false
    const columns = grid.columns.tracks
    const rows = grid.rows.tracks
    const span = { columns: at.columns.end - at.columns.start, rows: at.rows.end - at.rows.start }
    const grab = { column: nearestTrack(columns, press.x) - at.columns.start, row: nearestTrack(rows, press.y) - at.rows.start }
    // Everything is read once, as the press began: rows change height as the item moves, and chasing them would
    // make it jump about under the pointer
    const origin = element.getBoundingClientRect()
    const lifted = handle ? null : lift(element)
    let elsewhere = null
    const others = siblings
      .filter((child) => child !== element && child.getClientRects().length && !/^(absolute|fixed)$/.test(getComputedStyle(child).position))
      .map((child) => ({ element: child, rect: child.getBoundingClientRect(), lines: linesIn(child, grid) }))
    return {
      move(event) {
        const { clientX, clientY, altKey } = event
        // Well outside the grid, it's on its way to somewhere else on the page
        const away = Math.max(grid.left - clientX, clientX - grid.left - grid.width, grid.top - clientY, clientY - grid.top - grid.height) > 24
        if (lifted && away) {
          restore(before)
          pinned = false
          lifted.hold(origin.left + clientX - press.x, origin.top + clientY - press.y)
          elsewhere = aim(element, event)
          return
        }
        elsewhere = state.indicator = null
        const lines = { columns: { ...at.columns }, rows: { ...at.rows } }
        const shares = []
        // Dropped on another item, it shares that item's row: the two take half each, three a third, in the order
        // they sit under the pointer. Alt leaves it free to overlap instead
        const over = !handle && !altKey && others.find(({ rect }) => clientX >= rect.left && clientX <= rect.right && clientY >= rect.top && clientY <= rect.bottom)
        const mates = over ? others.filter((other) => other.lines.rows.start === over.lines.rows.start).toSorted((first, second) => first.lines.columns.start - second.lines.columns.start) : []
        if (over && mates.length < columns.length) {
          const order = [...mates]
          order.splice(mates.filter(({ rect }) => rect.left + rect.width / 2 < clientX).length, 0, null)
          const each = Math.floor(columns.length / order.length)
          order.forEach((mate, index) => {
            const shared = { start: 1 + index * each, end: index === order.length - 1 ? columns.length + 1 : 1 + (index + 1) * each }
            if (mate) shares.push([mate.element, { columns: shared, rows: mate.lines.rows }])
            else Object.assign(lines, { columns: shared, rows: { ...over.lines.rows } })
          })
        } else if (!handle) {
          const column = clamp(nearestTrack(columns, clientX) - grab.column, 1, Math.max(1, columns.length + 1 - span.columns))
          const row = Math.max(1, nearestTrack(rows, clientY, 24) - grab.row)
          lines.columns = { start: column, end: column + span.columns }
          lines.rows = { start: row, end: row + span.rows }
        } else {
          if (handle.x < 0) lines.columns.start = Math.min(nearestLine(columns, clientX), at.columns.end - 1)
          if (handle.x > 0) lines.columns.end = Math.max(nearestLine(columns, clientX), at.columns.start + 1)
          if (handle.y < 0) lines.rows.start = Math.min(nearestLine(rows, clientY), at.rows.end - 1)
          if (handle.y > 0) lines.rows.end = Math.max(nearestLine(rows, clientY, 24), at.rows.start + 1)
        }
        if (pinned || JSON.stringify(lines) !== JSON.stringify(at)) {
          pinned = true
          restore(before)
          pin(grid)
          for (const [mate, shared] of shares) place(mate, grid, shared)
          place(element, grid, lines)
        }
        if (!lifted) return
        const rect = lifted.hold(origin.left + clientX - press.x, origin.top + clientY - press.y)
        state.landing = { left: rect.left, top: rect.top, width: rect.width, height: rect.height }
      },
      end() {
        state.landing = null
        if (elsewhere) return drop(element, elsewhere, lifted)
        lifted?.settle()
        refit([element])
        commit(before)
      },
    }
  }

  // Dragging a column line gives one of the columns beside it what it takes from the other, in quarters of a
  // fraction, so the rest of the grid keeps its widths
  function dragLine(grid, line, press) {
    const element = grid.element
    const tracks = template(element, COLUMNS)
    const [first, second] = [parseFraction(tracks.sizes[line - 2]), parseFraction(tracks.sizes[line - 1])].map(Number)
    if (!first || !second) return null
    const wrapped = tracks.sizes[line - 2].startsWith('minmax')
    const widths = [grid.columns.tracks[line - 2], grid.columns.tracks[line - 1]].map((track) => track.end - track.start)
    const before = snapshot([element])
    let moved = false
    return {
      line: true,
      move({ clientX }) {
        if (!moved && Math.abs(clientX - press.x) < 4) return
        moved = true
        const total = first + second
        const share = clamp((widths[0] + clientX - press.x) / (widths[0] + widths[1]), 0, 1)
        const one = clamp(Math.round(share * total * 4) / 4, 0.25, total - 0.25)
        const sizes = [...tracks.sizes]
        for (const [index, value] of [[line - 2, one], [line - 1, total - one]]) sizes[index] = wrapped ? `minmax(0, ${value}fr)` : `${value}fr`
        restore(before)
        write(element, COLUMNS, formatTemplate({ sizes, names: tracks.names }))
        // Above a finger, which would cover it below
        state.note = { left: clientX + 14, top: press.touch ? press.y - 56 : press.y + 18, text: `${one}fr ${total - one}fr` }
      },
      end() {
        state.note = null
        commit(before)
      },
    }
  }

  const holdsChildren = (node) => node === document.body || record.groups.has(node) || (node.children.length > 0 && !holdsText(node))

  // Where a dragged element would go if it were let go here: before a sibling, into a container, or beside
  // another element as a pair. It can be anywhere on the page, not only in the parent it came from
  function aim(element, { clientX, clientY, altKey }) {
    state.indicator = state.landing = null
    const under = document.elementsFromPoint(clientX, clientY).find((node) => !isOurs(node) && node !== document.documentElement && !element.contains(node))
    const leaf = under && pick(under)
    if (!leaf || element.contains(leaf)) return null
    // Within a few pixels of a container's edge means beside it, not inside it. Not for a container the element is
    // already in, where the edge is as much the first or last place inside
    const atEdge = (node) => {
      const rect = rectOf(node)
      return !node.contains(element) && Math.min(clientX - rect.left, rect.right - clientX, clientY - rect.top, rect.bottom - clientY) < 10
    }
    let sibling = holdsChildren(leaf) && !(leaf !== document.body && atEdge(leaf)) ? null : leaf
    let parent = sibling ? sibling.parentElement : leaf
    while (parent !== document.body && parent.parentElement && atEdge(parent)) [sibling, parent] = [parent, parent.parentElement]
    if (sibling === element) return null
    if (geometry(parent)) {
      const rect = rectOf(parent)
      state.landing = { left: rect.left, top: rect.top, width: rect.width, height: rect.height }
      return { parent, before: null }
    }
    const style = getComputedStyle(parent)
    const across = style.display.endsWith('flex') && style.flexDirection.startsWith('row')
    const siblings = [...parent.children].filter((child) => child !== element && !isOurs(child) && child.getClientRects().length)
    // In a stack, the left or right third of another element puts the two side by side, half each
    const within = sibling && !across && !altKey ? (clientX - rectOf(sibling).left) / rectOf(sibling).width : 0.5
    if (within < 1 / 3 || within > 2 / 3) {
      const rect = rectOf(sibling)
      state.indicator = { left: (within > 2 / 3 ? rect.right : rect.left) - 1, top: rect.top, width: 2, height: rect.height }
      return { pair: sibling, after: within > 2 / 3 }
    }
    const middle = (rect) => (across ? rect.left + rect.width / 2 : rect.top + rect.height / 2)
    const before = siblings.find((other) => (across ? clientX : clientY) < middle(rectOf(other))) ?? null
    const near = before ?? siblings.at(-1)
    if (!near) {
      const rect = rectOf(parent)
      state.landing = { left: rect.left, top: rect.top, width: rect.width, height: rect.height }
      return { parent, before }
    }
    const rect = rectOf(near)
    state.indicator = across
      ? { left: (before ? rect.left : rect.right) - 1, top: rect.top, width: 2, height: rect.height }
      : { left: rect.left, top: (before ? rect.top : rect.bottom) - 1, width: rect.width, height: 2 }
    return { parent, before }
  }

  function drop(element, target, lifted) {
    state.indicator = state.landing = null
    const from = element.getBoundingClientRect()
    if (target?.pair) pair(target.pair, element, target.after)
    else if (target) move(element, target.before, target.parent)
    // From where it was let go to where the page now has it
    lifted.hold(from.left, from.top)
    lifted.settle()
  }

  function dragInFlow(element, press) {
    const origin = element.getBoundingClientRect()
    const lifted = lift(element)
    let target
    return {
      move(event) {
        lifted.hold(origin.left + event.clientX - press.x, origin.top + event.clientY - press.y)
        target = aim(element, event)
      },
      end: () => drop(element, target, lifted),
    }
  }

  // Two elements of a stack side by side: a new 12-column grid where the first stood, with half each
  function pair(sibling, element, after) {
    stamp()
    const parent = sibling.parentElement
    const wrapper = document.createElement('div')
    const inside = after ? [sibling, element] : [element, sibling]
    // Put back last to first as they stood, so each one's old neighbour is there to go before
    const stood = [sibling, element].toSorted((first, second) => (first.compareDocumentPosition(second) & 4 ? 1 : -1)).map((node) => [node, node.parentElement, node.nextSibling])
    const apply = () => {
      parent.insertBefore(wrapper, sibling)
      wrapper.append(...inside)
      record.groups.add(wrapper)
    }
    batch(() => {
      const saved = snapshot([wrapper, ...inside])
      apply()
      write(wrapper, 'display', 'grid')
      write(wrapper, COLUMNS, `repeat(12, ${FRACTION})`)
      write(inside[0], 'grid-column', '1 / span 6')
      write(inside[1], 'grid-column', '7 / span 6')
      for (const node of inside) write(node, 'grid-row', '')
      push({
        undo: () => {
          for (const [node, home, next] of stood) home.insertBefore(node, next)
          wrapper.remove()
          record.groups.delete(wrapper)
        },
        redo: apply,
      })
      commit(saved)
    })
    select([element])
  }

  function beginDrag(press, handle) {
    const element = press.element
    if (element === document.body || !element.parentElement) return null
    return geometry(element.parentElement) ? dragOnGrid(element, press, handle) : handle ? null : dragInFlow(element, press)
  }

  // ——— The overlay: outlines, the grid, its line badges and the handles, redrawn only when one of them moves

  let drawn = ''
  let painting = false
  function paint() {
    painting = state.on
    if (!state.on) return
    requestAnimationFrame(paint)
    // Paused, the page is the page's again, and nothing is drawn over it
    if (state.paused) {
      if (drawn) layer.replaceChildren()
      drawn = ''
      return
    }
    // The page's size, which the overlay is clipped to
    const bounds = document.documentElement.getBoundingClientRect()
    const size = `${Math.max(bounds.width, innerWidth)}px ${Math.max(bounds.height, innerHeight)}px`
    if (overlay.dataset.size !== size) {
      overlay.dataset.size = size
      ;[overlay.style.width, overlay.style.height] = size.split(' ')
    }
    if (state.selected.some((element) => !element.isConnected)) select(state.selected.filter((element) => element.isConnected))
    const parts = []
    const box = (kind, rect, extra) => parts.push({ kind, left: rect.left, top: rect.top, width: rect.width, height: rect.height, ...extra })
    const primary = state.selected.at(-1)
    const outer = primary?.parentElement && primary !== document.body ? geometry(primary.parentElement) : null
    const own = primary ? geometry(primary) : null
    const focus = state.drag?.grid ? outer : (own ?? outer)
    // Under a finger, padding grips and the handles that place or size columns sit too close to tell apart, so a touch
    // screen shows one or the other, as the panel's switch says. A pointer is fine enough for both
    const spacing = !state.touch || state.spacing
    const placing = !state.touch || !state.spacing

    for (const grid of [outer, own]) {
      if (!grid) continue
      const quiet = grid === focus ? '' : ' quiet'
      for (const track of grid.columns.tracks) box(`strip${quiet}`, { left: track.start, top: grid.top, width: track.end - track.start, height: grid.height })
      for (const track of grid.rows.tracks) box(`rule${quiet}`, { left: grid.left, top: track.start, width: grid.width, height: track.end - track.start })
    }
    if (state.hover && !state.drag && !state.selected.includes(state.hover)) box('hover', state.hover.getBoundingClientRect())
    for (const element of state.selected) box('selected', element.getBoundingClientRect())
    if (primary) {
      const rect = primary.getBoundingClientRect()
      box('tag', { left: rect.left, top: Math.max(rect.top, 16), width: 'auto', height: 'auto' }, { text: label(primary) })
      if (outer && !state.drag?.flow && placing) {
        for (const x of [-1, 0, 1]) {
          for (const y of [-1, 0, 1]) {
            if (x || y) parts.push({ kind: 'handle', left: rect.left + ((x + 1) / 2) * rect.width, top: rect.top + ((y + 1) / 2) * rect.height, x, y })
          }
        }
      }
    }
    if (focus && placing && (!state.drag || state.drag.line)) {
      // On a touch screen an item's handles sit on the grid's lines, too close to tell apart under a finger, so with an
      // item selected the lines are only numbers to read. With the grid itself selected they're dragged
      const still = state.touch && focus === outer
      const badge = (axis, line, left, top) => parts.push({ kind: still ? 'badge still' : 'badge', left, top, axis, line, text: focus[axis].names[line - 1]?.join(' ') || `${line}` })
      // Over the grid's top edge. Where that's been scrolled away or is under the panel, they keep to the edge of the
      // window the panel isn't at, within the grid, so a finger can still reach them
      const edge = focus.top > 28 ? focus.top - 12 : focus.top + 12
      const covering = panel.getBoundingClientRect()
      const covered = !panel.hidden && edge > covering.top - 12 && edge < covering.bottom + 12
      const atFoot = panel.dataset.corner?.startsWith('top') !== false
      const above = edge >= 16 && !covered ? edge : atFoot ? Math.max(Math.min(innerHeight - 28, focus.top + focus.height - 12), focus.top + 12) : Math.min(Math.max(16, focus.top + 12), focus.top + focus.height - 12)
      const beside = focus.left > 28 ? focus.left - 14 : focus.left + 14
      for (let line = 1; line <= focus.columns.tracks.length + 1 && focus.columns.tracks.length; line++) badge('columns', line, linePosition(focus.columns.tracks, line), above)
      for (let line = 1; line <= focus.rows.tracks.length + 1 && focus.rows.tracks.length; line++) badge('rows', line, beside, linePosition(focus.rows.tracks, line))
      if (focus.columns.tracks.length && !focus.columns.subgrid && !state.drag && !still) parts.push({ kind: 'badge add', left: focus.columns.tracks.at(-1).end + 22, top: above, add: 'columns', text: '+' })
    }
    // Grips for the selected container's padding, a side each, and for the gaps between its tracks or children
    if (primary?.children.length && spacing && (!state.drag || state.drag.spacing)) {
      const rect = primary.getBoundingClientRect()
      const style = getComputedStyle(primary)
      const edge = { left: rect.left + px(style.borderLeftWidth), right: rect.right - px(style.borderRightWidth), top: rect.top + px(style.borderTopWidth), bottom: rect.bottom - px(style.borderBottomWidth) }
      const padding = { left: px(style.paddingLeft), right: px(style.paddingRight), top: px(style.paddingTop), bottom: px(style.paddingBottom) }
      // In the middle of as much of it as is on screen, so a tall container's grips aren't a scroll away
      const middle = { x: (Math.max(edge.left, 0) + Math.min(edge.right, innerWidth)) / 2, y: (Math.max(edge.top, 0) + Math.min(edge.bottom, innerHeight)) / 2 }
      const grip = (left, top, upright, data) => parts.push({ kind: upright ? 'grip' : 'grip wide', left, top, ...data })
      for (const side of state.drag?.sides ?? []) {
        const upright = side === 'left' || side === 'right'
        box('band', {
          left: side === 'right' ? edge.right - padding.right : edge.left,
          top: side === 'bottom' ? edge.bottom - padding.bottom : edge.top,
          width: upright ? padding[side] : edge.right - edge.left,
          height: upright ? edge.bottom - edge.top : padding[side],
        })
      }
      if (rect.width > 64 && rect.height > 64) {
        grip(edge.left + gripInset(padding.left), middle.y, true, { space: 'padding', side: 'left' })
        grip(edge.right - gripInset(padding.right), middle.y, true, { space: 'padding', side: 'right' })
        grip(middle.x, edge.top + gripInset(padding.top), false, { space: 'padding', side: 'top' })
        grip(middle.x, edge.bottom - gripInset(padding.bottom), false, { space: 'padding', side: 'bottom' })
      }
      if (own) {
        for (let index = 1; index < own.columns.tracks.length; index++) grip(trackMidpoint(own.columns.tracks, index), middle.y, true, { space: 'gap', axis: 'columns' })
        for (let index = 1; index < own.rows.tracks.length; index++) grip(middle.x, trackMidpoint(own.rows.tracks, index), false, { space: 'gap', axis: 'rows' })
      } else if (style.display.endsWith('flex')) {
        const across = style.flexDirection.startsWith('row')
        const rects = [...primary.children].filter((child) => child.getClientRects().length).map((child) => child.getBoundingClientRect())
        for (let index = 1; index < rects.length; index++) {
          const [first, second] = [rects[index - 1], rects[index]]
          if (across) grip((first.right + second.left) / 2, middle.y, true, { space: 'gap', axis: 'columns' })
          else grip(middle.x, (first.bottom + second.top) / 2, false, { space: 'gap', axis: 'rows' })
        }
      }
    }
    if (state.landing) box('landing', state.landing)
    if (state.note) parts.push({ kind: 'note', ...state.note })
    if (state.indicator) box('drop', state.indicator)
    if (state.box) box('marquee', state.box)

    // Where each part is on the page rather than in the window, so scrolling changes none of them
    for (const part of parts) {
      part.left += scrollX
      part.top += scrollY
    }
    layer.grid = focus
    const text = JSON.stringify(parts)
    if (text === drawn) return
    drawn = text
    // Each part keeps the node it had, and only what's changed is written, so a drag moves a few nodes rather than
    // drawing them all afresh each frame
    const nodes = layer.children
    parts.forEach(({ kind, left, top, width, height, text: labelText, ...data }, index) => {
      let node = nodes[index]
      if (!node || node.className !== kind) {
        const made = h('div', { class: kind })
        if (node) node.replaceWith(made)
        else layer.append(made)
        node = made
      }
      const style = `left:${left}px;top:${top}px;${width === undefined ? '' : `width:${cssLength(width)};height:${cssLength(height)};`}${kind === 'handle' ? `cursor:${data.y < 0 ? 'n' : data.y > 0 ? 's' : ''}${data.x < 0 ? 'w' : data.x > 0 ? 'e' : ''}-resize` : ''}`
      if (node.getAttribute('style') !== style) node.setAttribute('style', style)
      if (node.textContent !== (labelText ?? '')) node.textContent = labelText ?? ''
      for (const key of Object.keys(node.dataset)) if (!(key in data)) delete node.dataset[key]
      for (const [key, value] of Object.entries(data)) if (node.dataset[key] !== String(value)) node.dataset[key] = value
    })
    while (nodes.length > parts.length) nodes[nodes.length - 1].remove()
  }

  layer.addEventListener('pointerdown', (event) => {
    // With Shift, ⌘ or Ctrl held, a press on a handle, grip or badge draws a box, as it does anywhere else
    if (boxing(event)) {
      event.preventDefault()
      state.press = { box: true, x: event.clientX, y: event.clientY }
      return
    }
    const { x, y } = event.target.dataset
    const element = state.selected.at(-1)
    if (event.target.matches('.grip') && element) {
      event.preventDefault()
      state.drag = dragSpacing(element, event.target.dataset, { x: event.clientX, y: event.clientY })
      return
    }
    if (event.target.matches('.badge') && layer.grid) {
      const { axis, line, add } = event.target.dataset
      event.preventDefault()
      if (add) return setCount(layer.grid.element, COLUMNS, layer.grid.columns.tracks.length + 1)
      // Pressed and moved it resizes the columns either side. Pressed twice, it's named, below. A finger is wider than
      // narrow columns, so it takes the line nearest where it pressed, rather than whichever badge it covered most
      const touch = event.pointerType === 'touch'
      const tracks = layer.grid.columns.tracks
      const at = touch && axis === 'columns' ? clamp(nearestLine(tracks, event.clientX), 2, tracks.length) : Number(line)
      if (axis === 'columns' && !layer.grid.columns.subgrid) state.drag = dragLine(layer.grid, at, { x: event.clientX, y: event.clientY, touch })
      return
    }
    if (!event.target.matches('.handle') || !element) return
    event.preventDefault()
    state.drag = beginDrag({ element, x: event.clientX, y: event.clientY }, { x: Number(x), y: Number(y) })
    if (state.drag) state.drag.grid = true
  })

  layer.addEventListener('dblclick', (event) => {
    const { axis, line } = event.target.dataset
    const grid = layer.grid
    if (!event.target.matches('.badge') || !grid || !axis) return
    if (grid[axis].subgrid) return say('Name this line on the grid it comes from')
    Object.assign(naming.style, { left: event.target.style.left, top: event.target.style.top })
    naming.value = grid[axis].names[line - 1]?.join(' ') ?? ''
    naming.hidden = false
    naming.focus()
    naming.select()
    naming.commit = () => nameLine(grid.element, axis, Number(line), naming.value)
  })

  naming.addEventListener('change', () => naming.commit())
  naming.addEventListener('blur', () => (naming.hidden = true))
  naming.addEventListener('keydown', (event) => event.key === 'Enter' && naming.blur())

  // ——— The panel

  let message = ''
  let messageTimer
  function say(text) {
    message = text
    clearTimeout(messageTimer)
    messageTimer = setTimeout(() => {
      message = ''
      render()
    }, 2400)
    render()
  }

  const api = {
    state,
    isMac,
    message: () => message,
    // A message goes under the panel, or over it when the panel has been moved too low for that
    messageAbove: () => panel.getBoundingClientRect().bottom + 56 > innerHeight,
    count: () => report().count,
    breakpoints,
    setFrom(name) {
      state.from = name
      render()
    },
    label,
    geometry,
    select,
    // What holds the selected element, and the first thing it holds, as ⇧↵ and ↵ go
    parentOf: (element) => (element && element !== document.body ? element.parentElement : null),
    childOf: (element) => element?.firstElementChild ?? null,
    toggle,
    group,
    ungroup,
    explode,
    duplicate,
    remove,
    reset,
    insert,
    presetOf,
    // The site's presets, Grid's own and those saved in this browser
    presets: () => ({ site: library.site, builtIn, own: library.own }),
    savePreset(cells) {
      if (library.own.some((preset) => preset.cells.join() === cells.join())) return say('That one’s saved already')
      library.own = [...library.own, { name: `Spans ${cells.join(', ')} of 12`, cells }]
      writeSaved(library.own)
      say('Saved')
    },
    forgetPreset(index) {
      library.own = library.own.filter((_, at) => at !== index)
      writeSaved(library.own)
      render()
    },
    copy,
    undo: () => (history.done.length ? undo() : say('Nothing to undo')),
    redo: () => (history.undone.length ? redo() : say('Nothing to redo')),
    setLayout,
    setCount,
    setValue,
    setFit,
    fitted,
    holdsText,
    written: (element, property) => composed(element, property) || authored(element, property),
    assign: (element, property, value) => change([element], () => assign(element, property, value)),
    gapOf(element) {
      const gap = getComputedStyle(element).gap
      return gapSteps(composed(element, 'gap')) ?? (composed(element, 'gap') || (gap === 'normal' ? '' : gap))
    },
    setGap: (element, value) => setValue(element, 'gap', gapValue(value, Boolean(getComputedStyle(document.documentElement).getPropertyValue('--spacing')))),
    setSubgrid,
    // Hands the page back, to use its own menus and links, while the panel and what's selected stay
    setPaused: (on) => {
      state.paused = on
      holdPage()
      state.hover = state.press = state.drag = state.box = null
      state.drawing = false
      render()
    },
    draw: () => {
      state.drawing = true
      say('Drag around what to select')
    },
    setLanes,
    placeOf(element, outer) {
      const { columns, rows } = linesIn(element, outer)
      return `Column ${columns.start} / ${columns.end}, row ${rows.start} / ${rows.end}`
    },
    spansAll: (element) => spansAll(element),
    setSpansAll,
    clearPlace(element) {
      if (!composed(element, 'grid-column') && !composed(element, 'grid-row')) return say('The grid already places it')
      change([element], () => ['grid-column', 'grid-row'].forEach((property) => write(element, property, '')))
    },
    // Collapsed, the panel is a toolbar, which it stays until it's expanded
    setCollapsed(on) {
      state.collapsed = on
      localStorage.setItem(COLLAPSED, String(on))
      render()
    },
    setSpacing(on) {
      state.spacing = on
      render()
    },
    setSeveral(on) {
      state.several = on
      render()
    },
  }

  let rendering = false
  function render() {
    if (rendering) return
    rendering = true
    // After the event that asked for it, so several changes in one go draw once
    setTimeout(() => {
      rendering = false
      draw(api)
    })
  }

  function reset() {
    if (!history.done.length) return say('Nothing to put back')
    while (history.done.length) {
      const last = history.done.pop()
      last.undo()
      history.undone.push(last)
    }
    save()
    select(state.selected.filter((element) => element.isConnected))
  }

  async function copy() {
    const { count, text } = report()
    if (!count) return say('No changes to copy yet')
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      // A page that isn't allowed the clipboard, such as one in a frame, can still copy what's selected
      const holder = h('textarea', { style: 'position:fixed;opacity:0' })
      holder.value = text
      root.append(holder)
      holder.select()
      document.execCommand('copy')
      holder.remove()
    }
    // Said on the button itself, in the room it already has
    state.copied = true
    setTimeout(() => {
      state.copied = false
      render()
    }, 1600)
    render()
  }

  // The panel moves by its header, to get it off whatever is being worked on, and settles in the corner nearest where
  // it's let go. It's in that corner next time too
  try {
    panel.dataset.corner = localStorage.getItem(CORNER) || 'top-right'
  } catch {
    panel.dataset.corner = 'top-right'
  }
  function settle() {
    const before = panel.getBoundingClientRect()
    const corner = `${before.top + before.height / 2 < innerHeight / 2 ? 'top' : 'bottom'}-${before.left + before.width / 2 < innerWidth / 2 ? 'left' : 'right'}`
    for (const property of ['left', 'top', 'right', 'bottom']) panel.style.removeProperty(property)
    panel.dataset.corner = corner
    try {
      localStorage.setItem(CORNER, corner)
    } catch {}
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    // From where it was let go to the corner, as a glide
    const after = panel.getBoundingClientRect()
    panel.style.transition = 'none'
    panel.style.translate = `${before.left - after.left}px ${before.top - after.top}px`
    panel.getBoundingClientRect()
    panel.style.transition = 'translate 0.24s cubic-bezier(0.2, 0.8, 0.2, 1)'
    panel.style.translate = '0 0'
  }
  panel.addEventListener('pointerdown', (event) => {
    // From anywhere in the header but its icon buttons, as the path fills most of it on a phone. A path's name that's
    // dragged isn't pressed
    const path = event.composedPath()
    if (!path.some((node) => node.localName === 'header') || path.some((node) => node.localName === 'button' && node.hasAttribute('aria-label'))) return
    const rect = panel.getBoundingClientRect()
    const from = { x: event.clientX - rect.left, y: event.clientY - rect.top }
    let moved = false
    const drag = (pointer) => {
      moved = true
      Object.assign(panel.style, { left: `${clamp(pointer.clientX - from.x, 0, innerWidth - rect.width)}px`, top: `${clamp(pointer.clientY - from.y, 0, innerHeight - 40)}px`, right: 'auto', bottom: 'auto', translate: '', transition: '' })
    }
    // A finger's drag can end as a cancel, where the browser took the touch over
    const end = () => {
      removeEventListener('pointermove', drag)
      removeEventListener('pointerup', end)
      removeEventListener('pointercancel', end)
      if (moved) settle()
    }
    addEventListener('pointermove', drag)
    addEventListener('pointerup', end)
    addEventListener('pointercancel', end)
  })

  // ——— The page's own events, caught before the page sees them while Grid is on

  // On, and not paused for the page to be used
  const live = () => state.on && !state.paused

  const swallow = (event) => {
    if (!live() || ours(event)) return
    event.preventDefault()
    event.stopPropagation()
  }

  // A box drawn over the page selects what's inside it, as whole children of one parent. Let go with ⌘ or Ctrl
  // held and they're grouped too
  function drawBox(origin) {
    let edges = null
    return {
      move(event) {
        edges = { left: Math.min(origin.x, event.clientX), top: Math.min(origin.y, event.clientY), right: Math.max(origin.x, event.clientX), bottom: Math.max(origin.y, event.clientY) }
        state.box = { left: edges.left, top: edges.top, width: edges.right - edges.left, height: edges.bottom - edges.top }
      },
      end(event) {
        state.box = null
        state.drawing = false
        const found = edges ? [...new Set(enclosed(document.body, edges, { skip: isOurs }).map(pick).filter(Boolean))] : []
        if (!found.length) return say('Draw around whole elements')
        select(found)
        if (found.length > 1 && (event?.metaKey || event?.ctrlKey)) group()
      },
    }
  }

  function onPointerDown(event) {
    if (!live() || ours(event) || event.button !== 0) return
    if (event.pointerType === 'touch') return onTouchDown(event)
    swallow(event)
    root.activeElement?.blur()
    const target = pickAt(event.target, event.clientX, event.clientY)
    const held = target && state.selected.find((element) => element.contains(target))
    // Clicked, it adds to what's selected or takes from it. Dragged, it draws a box from wherever it started, over an
    // element, what's selected or nothing, and moves nothing
    if (boxing(event)) {
      state.press = { box: true, x: event.clientX, y: event.clientY, toggle: target && (() => select(held ? state.selected.filter((other) => other !== held) : [...state.selected, resolve(target)])) }
      return
    }
    if (!target) return
    // A press on what's selected may be the start of dragging it, so going inside it waits until the press ends
    if (!held) select([resolve(target)])
    state.press = { element: held ?? state.selected[0], inside: held && held !== target ? childOf(held, target) : null, x: event.clientX, y: event.clientY }
  }

  // A finger scrolls the page, so a tap selects once it's let go without having moved. A touch that starts on what's
  // selected and moves is a drag, which the touchmove listener below keeps the page from scrolling under
  function onTouchDown(event) {
    if (!state.touch) {
      state.touch = true
      render()
    }
    if (state.drawing) {
      state.press = { box: true, touch: true, x: event.clientX, y: event.clientY }
      return
    }
    const target = pickAt(event.target, event.clientX, event.clientY)
    if (!target) return
    const held = state.selected.find((element) => element.contains(target))
    state.tap = { x: event.clientX, y: event.clientY, target, held }
    if (held) state.press = { element: held, inside: null, touch: true, x: event.clientX, y: event.clientY }
  }

  // A tap on what's selected goes inside it, as a click does. With several on, it adds or takes away
  function tapped({ target, held }) {
    state.zoom = true
    root.activeElement?.blur()
    if (state.several) select(held ? state.selected.filter((other) => other !== held) : [...state.selected, resolve(target)])
    else if (held) select([held === target ? held : childOf(held, target)])
    else select([resolve(target)])
  }

  // A pointer can move several times a frame, at 120Hz or more, so only the last move of each frame is acted on.
  // What's read of it is kept as it was, as an event's path is gone once it has been handled
  let moved = null
  function onPointerMove(event) {
    if (!live()) return
    const first = !moved
    const { clientX, clientY, altKey, shiftKey, metaKey, ctrlKey, pointerType } = event
    moved = { clientX, clientY, altKey, shiftKey, metaKey, ctrlKey, pointerType, ours: ours(event) }
    if (first) requestAnimationFrame(flushMove)
  }

  function flushMove() {
    const event = moved
    moved = null
    if (event && live()) handleMove(event)
  }

  function handleMove(event) {
    if (state.drag) return state.drag.move(event)
    if (state.press) {
      if (Math.hypot(event.clientX - state.press.x, event.clientY - state.press.y) < 4) return
      if (state.press.box) {
        state.drag = drawBox(state.press)
        state.press = null
        return state.drag.move(event)
      }
      select([state.press.element])
      state.drag = beginDrag(state.press)
      if (state.drag) state.drag[geometry(state.press.element.parentElement) ? 'grid' : 'flow'] = true
      state.press = state.drag ? state.press : null
      return state.drag?.move(event)
    }
    const target = event.ours || event.pointerType === 'touch' ? null : pickAt(document.elementFromPoint(event.clientX, event.clientY), event.clientX, event.clientY)
    state.hover = target && resolve(target)
  }

  function onPointerUp(event) {
    flushMove()
    const { tap } = state
    state.tap = null
    if (state.drag) {
      state.drag.end(event)
      state.drag = null
      render()
    } else if (state.press?.box) state.press.toggle?.()
    else if (tap && event.type === 'pointerup' && Math.hypot(event.clientX - tap.x, event.clientY - tap.y) < 10) tapped(tap)
    else if (state.press?.inside) select([state.press.inside])
    else if (state.press && !state.press.touch && state.selected.length > 1) select([state.press.element])
    state.press = null
  }

  function onKeyDown(event) {
    const command = event.metaKey || event.ctrlKey
    if (keys?.matches(event)) {
      event.preventDefault()
      return toggle()
    }
    if (!live()) return
    const target = event.composedPath()[0]
    // Typing in the page, such as into its own search, is the page's
    if (!ours(event) && (target.isContentEditable || /^(INPUT|SELECT|TEXTAREA)$/.test(target.tagName))) return
    if (ours(event) && /^(INPUT|SELECT|TEXTAREA)$/.test(target.tagName)) return event.key === 'Escape' && target.blur()
    const key = event.key.toLowerCase()
    // A focused control in the panel keeps the keys that work it, and an open menu or list keeps them all
    if (ours(event) && (event.composedPath().includes(floats) || key.startsWith('arrow') || ['enter', 'tab', ' '].includes(key))) return
    const primary = state.selected.at(-1)
    // Undo keeps ⌘Z, as the page's own undo is Grid's while it's open. The rest are single letters, so none takes a
    // key the browser keeps, such as ⌘D for a bookmark or ⌘G for find next
    if (command && key === 'z') (event.shiftKey ? redo : undo)()
    else if (command || (event.altKey && !key.startsWith('arrow'))) return
    else if (key === 'g' && primary) (event.shiftKey ? ungroup : group)()
    else if (key === 'd' && !event.shiftKey && primary) duplicate()
    else if (key === 'e' && !event.shiftKey && primary) explode()
    else if ((key === 'delete' || key === 'backspace') && primary) remove()
    else if (key === 'f' && !event.shiftKey && primary) setSpansAll(primary)
    else if (key === 's' && !event.shiftKey) insert()
    else if (key === 'escape' && state.selected.length) select([])
    else if (key === 'escape') toggle(false)
    else if (key === 'enter' && primary) {
      const next = event.shiftKey ? (primary === document.body ? null : primary.parentElement) : primary.firstElementChild
      if (next) select([next])
    } else if (key === 'tab' && primary) {
      const next = event.shiftKey ? primary.previousElementSibling : primary.nextElementSibling
      if (next && !isOurs(next)) select([next])
    } else if (key.startsWith('arrow') && primary) {
      if (event.altKey) nudge(key, true)
      else if (event.shiftKey) nudge(key, false)
      else walk(key)
    }
    else return
    event.preventDefault()
    event.stopPropagation()
  }

  function toggle(on = !state.on) {
    if (on === state.on) return
    state.on = on
    holdPage()
    panel.hidden = !on
    open.hidden = on || !launcher
    state.hover = state.press = state.drag = null
    drawn = ''
    layer.replaceChildren()
    if (on) {
      if (!host.isConnected) document.documentElement.append(host)
      if (!overlay.isConnected) document.documentElement.append(overlay)
      render()
      if (!painting) requestAnimationFrame(paint)
    }
    try {
      sessionStorage.setItem(OPEN, on ? '1' : '')
    } catch {}
    onToggle?.(on)
    announce()
  }

  addEventListener('pointerdown', onPointerDown, true)
  addEventListener('pointermove', onPointerMove, true)
  addEventListener('pointerup', onPointerUp, true)
  addEventListener('pointercancel', onPointerUp, true)
  addEventListener('touchmove', (event) => state.on && (state.press || state.drag) && event.cancelable && event.preventDefault(), { capture: true, passive: false })
  // A tap that selects would otherwise count towards a double-tap that zooms the page in
  addEventListener(
    'touchend',
    (event) => {
      if (state.zoom && event.cancelable) event.preventDefault()
      state.zoom = false
    },
    { capture: true, passive: false },
  )
  addEventListener('keydown', onKeyDown, true)
  for (const type of ['click', 'dblclick', 'auxclick', 'mousedown', 'mouseup', 'dragstart', 'submit']) addEventListener(type, swallow, true)
  document.documentElement.append(host, overlay)
  render()
  // A dev server with Grid's plugin keeps the changes in a file as well, and says which
  fetch('/__grid')
    .then((response) => (response.ok && response.headers.get('content-type') === null ? response.text() : ''))
    .then((file) => {
      state.file = /^[\w./-]+\.md$/.test(file) ? file : ''
      render()
    })
    .catch(() => {})
  resume()
  try {
    if (sessionStorage.getItem(OPEN)) toggle(true)
  } catch {}

  const tool = {
    toggle,
    get active() {
      return state.on
    },
    /** The changes so far, as the text Copy changes gives */
    changes: () => report(),
    /** What Grid can be asked to do just now, for a site's own menu of commands to list and run */
    commands() {
      const { count } = report()
      return [
        { id: 'grid', name: state.on ? 'Close Grid' : 'Open Grid', keys: keys?.shown, run: () => toggle() },
        ...(count ? [{ id: 'grid-copy', name: `Copy ${count} layout ${count === 1 ? 'change' : 'changes'}`, run: copy }, { id: 'grid-reset', name: 'Reset layout changes', run: reset }] : []),
      ]
    },
  }
  announce()
  return tool
}
