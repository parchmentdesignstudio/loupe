// Grid's panel in each of its states at once, to design it as a whole: it changes with what's selected, with the
// pointer, and with what it's been asked. Each is the real panel, handed a stand-in for client.js that reads a page
// drawn out of sight here, so its controls come from real elements, as they would on a page
import { useState } from 'react'
import { popover } from '@parchment/ui'
import { Panel, PresetGrids } from './panel.jsx'
import { builtIn } from './presets.js'

const BREAKPOINTS = { base: 0, sm: 640, md: 768, lg: 1024, xl: 1280 }
const nothing = () => {}

// A page with something of each kind to select: a grid, an item of it, a subgrid, masonry, flex and text
function Fixture({ into }) {
  return (
    <div ref={into} aria-hidden="true" inert style={{ position: 'fixed', left: -10000, top: 0, width: 960, visibility: 'hidden' }}>
      <main className="page" style={{ display: 'grid', gridTemplateColumns: 'repeat(12, minmax(0, 1fr))', gap: 24, padding: 24 }}>
        <h1 className="title" style={{ gridColumn: '1 / -1' }}>
          Tide tables
        </h1>
        <section className="cards" style={{ gridColumn: '1 / -1', display: 'grid', gridTemplateColumns: 'subgrid', gap: 24 }}>
          <article className="card" style={{ gridColumn: '1 / span 4', padding: 8 }}>
            <div className="media" style={{ height: 80 }} />
            <p>A month of high and low water</p>
          </article>
          <article className="card" style={{ gridColumn: '5 / span 4', padding: 8 }}>
            <div className="media" style={{ height: 80 }} />
          </article>
          <article className="card wide" style={{ gridColumn: '1 / -1', padding: 8 }}>
            <div className="media" style={{ height: 80 }} />
          </article>
        </section>
        <div className="rows" style={{ gridColumn: '1 / -1', gridRow: 'span 2', display: 'grid', gridTemplateColumns: 'subgrid', gridTemplateRows: 'subgrid' }}>
          <p>High water</p>
          <p>Low water</p>
        </div>
        <div className="masonry" data-display="grid-lanes" style={{ gridColumn: '1 / -1', display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 16 }}>
          <div style={{ height: 40 }} />
          <div style={{ height: 60 }} />
        </div>
        <nav className="links" style={{ gridColumn: '1 / -1', display: 'flex', gap: 8 }}>
          <a href="#one">One</a>
          <a href="#two">Two</a>
        </nav>
      </main>
    </div>
  )
}

// What the panel asks of client.js, answered from the fixture. Nothing it's asked to do changes anything
function standIn({ selected = [], touch = false, collapsed = false, paused = false, spacing = false, several = false, count = 0, copied = false, message = '', wide = true, own = [], site = [] }) {
  return {
    state: { selected, touch, collapsed, paused, spacing, several, copied, from: 'base' },
    isMac: true,
    count: () => count,
    message: () => message,
    messageAbove: () => false,
    // A phone is narrower than the first breakpoint, so it has only every width
    breakpoints: () => (wide ? BREAKPOINTS : { base: 0 }),
    label: (element) => element.localName + (element.classList[0] ? `.${element.classList[0]}` : ''),
    geometry(element) {
      const style = getComputedStyle(element)
      if (style.display !== 'grid') return null
      // A subgrid's columns read as its lines' names, one more than its tracks
      const words = style.gridTemplateColumns.split(' ')
      const tracks = words[0] === 'subgrid' ? words.slice(2) : words
      return { columns: { tracks } }
    },
    written: (element, property) => (property === 'display' && element.dataset.display) || element.style.getPropertyValue(property),
    holdsText: (element) => [...element.childNodes].some((node) => node.nodeType === Node.TEXT_NODE && node.textContent.trim()),
    fitted: () => false,
    spansAll: (element) => element.style.gridColumn === '1 / -1',
    gapOf: (element) => getComputedStyle(element).gap.split(' ')[0],
    parentOf: (element) => element?.parentElement ?? null,
    childOf: (element) => element?.firstElementChild ?? null,
    presets: () => ({ site, builtIn, own }),
    // The fixture's cards span four columns each
    presetOf: (element) => (element?.classList.contains('cards') ? [4, 4, 12] : null),
    ...Object.fromEntries(
      ['select', 'toggle', 'setFrom', 'copy', 'group', 'ungroup', 'explode', 'duplicate', 'remove', 'reset', 'undo', 'redo', 'draw', 'clearPlace', 'setSpansAll', 'setLayout', 'setCount', 'setValue', 'setGap', 'setSubgrid', 'setLanes', 'setFit', 'setPaused', 'setSeveral', 'setSpacing', 'setCollapsed', 'assign', 'insert', 'savePreset', 'forgetPreset'].map((name) => [name, nothing]),
    ),
  }
}

// Each state by its name, from the fixture's elements
const states = (find) => [
  ['Nothing selected', {}],
  ['Nothing selected, on a phone', { touch: true, wide: false }],
  ['Text', { selected: [find('.title')] }],
  ['Grid', { selected: [find('.page')], count: 12 }],
  ['Subgrid', { selected: [find('.cards')] }],
  ['Subgrid, columns and rows', { selected: [find('.rows')] }],
  ['Grid item', { selected: [find('.card')] }],
  ['Grid item, across every column', { selected: [find('.wide')] }],
  ['Masonry', { selected: [find('.masonry')] }],
  ['Flex', { selected: [find('.links')] }],
  ['Several selected', { selected: [find('.title'), find('.links')] }],
  ['Grid, on a phone', { selected: [find('.page')], touch: true, wide: false, count: 3 }],
  ['Padding and gaps, on a phone', { selected: [find('.page')], touch: true, wide: false, spacing: true }],
  ['Paused', { selected: [find('.card')], paused: true }],
  ['A message', { selected: [find('.page')], message: 'Copied 3 changes' }],
  ['Copied', { selected: [find('.page')], count: 3, copied: true }],
  ['Collapsed', { collapsed: true }],
  ['Collapsed, a grid', { selected: [find('.page')], collapsed: true }],
  ['Collapsed, on a phone', { selected: [find('.card')], touch: true, wide: false, collapsed: true }],
  ['Preset grids', { presets: true }],
  ['Preset grids, a grid selected', { selected: [find('.cards')], presets: true, own: [{ name: 'Spans 4, 4, 12 of 12', cells: [4, 4, 12] }] }],
  ['Preset grids, from the site', { presets: true, site: [{ name: 'Feature', cells: [12, 4, 4, 4] }, { name: 'Gallery', modules: [4, 2] }] }],
]

/** Every state of Grid's panel, side by side */
export function GridStates() {
  // The fixture once it's drawn, as the panel reads its elements
  const [fixture, setFixture] = useState(null)
  const find = (selector) => fixture.querySelector(selector)
  return (
    <>
      <Fixture into={setFixture} />
      {fixture && (
        <div className="grid grid-cols-[repeat(auto-fill,18rem)] items-start gap-x-8 gap-y-14">
          {states(find).map(([name, options]) => (
            <figure key={name} className="flex flex-col gap-3">
              <figcaption className="text-label text-muted">{name}</figcaption>
              {options.presets ? (
                <div className={popover({ className: 'w-60' })}>
                  <PresetGrids api={standIn(options)} element={options.selected?.at(-1)} />
                </div>
              ) : (
                <Panel api={standIn(options)} />
              )}
            </figure>
          ))}
        </div>
      )}
    </>
  )
}
