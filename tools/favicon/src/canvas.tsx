// oxlint-disable jsx-a11y/prefer-tag-over-role -- a tab and a gallery are each drawn from several parts, so a div takes the role
import { Icon } from '@parchment/icons/react'
import { Button, GridList, GridListItem, tv } from '@parchment/ui'
import { type PointerEvent, type ReactNode, useEffect, useId, useRef, useState } from 'react'
import type { Display } from './display'
import { headHtml } from './files'
import { useFrame } from './frames'
import { describeSource, displayWidth, groups, warningFor } from './outputs'
import type { Art, Output, Site } from './types'
import { checker } from './ui'

const heading = 'text-body font-medium'

interface CanvasProps {
  art: Art
  site: Site
  selected: string
  onSelect: (id: string) => void
  display: Display
}

export function Canvas({ art, site, selected, onSelect, display }: CanvasProps) {
  const { view, masks: showMasks } = display
  const id = useId()
  return (
    <>
      <Masks />
      <section className="flex flex-col gap-3.5">
        <h2 className={heading}>Browser tab</h2>
        <div className="flex flex-wrap gap-3">
          <BrowserTab name={site.name} tone="light" />
          <BrowserTab name={site.name} tone="dark" />
        </div>
      </section>
      {groups.map((group) => (
        <section key={group.id} className="flex flex-col gap-3.5">
          <h2 id={`${id}-${group.id}`} className={heading}>
            {group.title}
          </h2>
          {view === 'row' ? (
            <Strip>
              <GridList
                aria-labelledby={`${id}-${group.id}`}
                layout="grid"
                selectionMode="single" shouldSelectOnPressUp
                disallowEmptySelection
                selectedKeys={group.outputs.some((output) => output.id === selected) ? [selected] : []}
                onSelectionChange={(keys) => {
                  const [key] = keys === 'all' ? [] : keys
                  if (key != null) onSelect(String(key))
                }}
                // One row beside the sidebars, each board’s art sharing a baseline whatever its label, so their sizes
                // compare. The grid layout’s own columns go, so each takes its board’s width. On a phone they wrap
                className="flex flex-wrap items-end gap-x-6 gap-y-7 md:grid md:w-max md:auto-cols-max md:grid-flow-col md:grid-cols-none md:grid-rows-[auto_auto] md:gap-y-2.5"
              >
                {group.outputs.map((output) => (
                  <Board key={output.id} output={output} art={art} showMasks={showMasks} display={display} />
                ))}
              </GridList>
            </Strip>
          ) : (
            <Stack outputs={group.outputs} art={art} showMasks={showMasks} actual={display.actual} selected={selected} onSelect={onSelect} label={group.title} />
          )}
        </section>
      ))}
      <HeadCode code={headHtml(art, site)} />
    </>
  )
}

// A browser’s own colours, not the tool’s, as a tab looks the same whichever theme this is in
const tabTones = {
  light: { strip: '#dee1e6', tab: '#ffffff', text: '#1f1f1f', muted: '#5f6368' },
  dark: { strip: '#202124', tab: '#35363a', text: '#e8eaed', muted: '#9aa0a6' },
}

/** The 32px favicon drawn at 16, as a browser shows it on a 2x screen, beside the site’s name in a tab */
function BrowserTab({ name, tone }: { name: string; tone: keyof typeof tabTones }) {
  const colours = tabTones[tone]
  return (
    <div className="flex w-72 items-end rounded-lg px-2 pt-2" style={{ background: colours.strip }} aria-label={`${name}, in a ${tone} browser tab`} role="img">
      <div className="flex h-9 min-w-0 flex-1 items-center gap-2 rounded-t-lg px-3" style={{ background: colours.tab, color: colours.text }}>
        <canvas ref={useFrame('favicon-32')} width={32} height={32} className="size-4 shrink-0" />
        {/* loupe-lint-ignore: a browser’s own 13px, which doesn’t follow the tool’s type */}
        <span className="flex-1 truncate text-[13px]">{name}</span>
        {/* loupe-lint-ignore: the same */}
        <span aria-hidden="true" className="text-[13px]" style={{ color: colours.muted }}>
          ×
        </span>
      </div>
    </div>
  )
}

function dragStrip(event: PointerEvent<HTMLDivElement>) {
  if (event.button !== 0 || event.pointerType !== 'mouse') return
  const area = event.currentTarget
  const start = { x: event.clientX, left: area.scrollLeft }
  let dragging = false
  const move = (each: globalThis.PointerEvent) => {
    const by = each.clientX - start.x
    if (!dragging && Math.abs(by) < 4) return
    if (!dragging) {
      dragging = true
      area.setPointerCapture(each.pointerId)
      area.style.cursor = 'grabbing'
    }
    area.scrollLeft = start.left - by
  }
  const end = () => {
    area.removeEventListener('pointermove', move)
    area.style.cursor = ''
    if (dragging) area.addEventListener('click', (click) => click.stopPropagation(), { capture: true, once: true })
  }
  area.addEventListener('pointermove', move)
  area.addEventListener('pointerup', end, { once: true })
  area.addEventListener('pointercancel', end, { once: true })
}

/** A group’s row, which scrolls on its own so its heading stays put, and drags sideways from anywhere on it, its icons
    included. A drag that moves doesn’t also choose what it started on. It runs to the canvas’s edges */
function Strip({ children }: { children: ReactNode }) {
  return (
    <div onPointerDownCapture={dragStrip} className="md:-mx-6 md:overflow-x-auto md:px-6 md:pt-0.5 md:pb-3 md:[scrollbar-width:thin]">
      {children}
    </div>
  )
}

/** A group’s outputs on top of each other, centred on their feet, the one shown in front and the rest faint behind,
    stepped through as a gallery */
function Stack({
  outputs,
  art,
  showMasks,
  actual,
  selected,
  onSelect,
  label,
}: {
  outputs: Output[]
  art: Art
  showMasks: boolean
  actual: boolean
  selected: string
  onSelect: (id: string) => void
  label: string
}) {
  const [own, setOwn] = useState(0)
  const chosen = outputs.findIndex((output) => output.id === selected)
  const index = chosen === -1 ? own : chosen
  const current = outputs[index]
  const step = (by: number) => {
    const next = (index + by + outputs.length) % outputs.length
    setOwn(next)
    onSelect(outputs[next].id)
  }
  const source = describeSource(current, art)
  const warning = warningFor(current, art)

  return (
    <div className="flex max-w-full flex-col items-center gap-3 md:w-max md:max-w-none">
      {/* oxlint-disable jsx-a11y/no-noninteractive-element-interactions, jsx-a11y/no-noninteractive-tabindex -- the gallery takes focus so its arrow keys step it, beside the buttons that do the same */}
      <div
        role="group"
        aria-roledescription="gallery"
        aria-label={`${label}, ${current.label}, ${index + 1} of ${outputs.length}`}
        tabIndex={0}
        onKeyDown={(event) => {
          if (event.key === 'ArrowRight') step(1)
          if (event.key === 'ArrowLeft') step(-1)
        }}
        className={`grid place-items-end-center rounded-lg border border-bleed/8 p-4 outline-offset-2 outline-ink focus-visible:outline-2 ${checker}`}
      >
        {outputs.map((output, each) => (
          <span key={output.id} className={`col-start-1 row-start-1 transition-opacity duration-150 ${each === index ? 'z-1' : 'opacity-15'}`}>
            <Frame output={output} width={displayWidth(output, actual)} mask={showMasks ? output.mask : undefined} />
          </span>
        ))}
      </div>
      {/* oxlint-enable jsx-a11y/no-noninteractive-element-interactions, jsx-a11y/no-noninteractive-tabindex */}
      <div className="flex items-center gap-2">
        <Button variant="ghost" shape="full" size="small" aria-label="Previous" onPress={() => step(-1)}>
          <Icon name="chevron-left" />
        </Button>
        <span className="flex min-w-44 flex-col items-center gap-px text-center">
          <span className="font-medium">
            {current.label}
            {current.note && <span className="font-mono text-label font-normal text-muted"> · {current.note}</span>}
          </span>
          <span className="font-mono text-label text-muted">
            {current.w} × {current.h} · {index + 1} of {outputs.length}
          </span>
          {source && <span className="font-mono text-label text-muted">{source}</span>}
          {warning && <span className="text-label text-danger">{warning}</span>}
        </span>
        <Button variant="ghost" shape="full" size="small" aria-label="Next" onPress={() => step(1)}>
          <Icon name="chevron-right" />
        </Button>
      </div>
    </div>
  )
}

// A board is a tile without the tile’s own frame or chosen ring, as its art carries one, which shows it’s chosen
const tile = 'grid max-w-full justify-items-center gap-2.5 [--grid-list-tile-edge-width:0px] [--grid-list-tile-padding:0px] [--grid-list-item-selected-edge:transparent] md:row-span-2 md:grid-rows-subgrid md:gap-0'
const artFrame = `flex items-end gap-3 self-end rounded-lg border border-bleed/8 p-2.5 group-data-[hovered]/item:border-bleed/24 group-data-[selected]/item:outline-2 group-data-[selected]/item:-outline-offset-1 group-data-[selected]/item:outline-ink ${checker}`

interface BoardProps {
  output: Output
  art: Art
  showMasks: boolean
  display: Display
}

function Board({ output, art, showMasks, display }: BoardProps) {
  const source = describeSource(output, art)
  const warning = warningFor(output, art)
  const mask = showMasks ? output.mask : undefined
  return (
    <GridListItem id={output.id} textValue={output.label} className={tile}>
      <span className={artFrame}>
        <Frame output={output} width={displayWidth(output, display.actual)} mask={mask} />
        {display.scaled && output.w <= 64 && <Frame output={output} width={output.w * 4} isZoomed />}
      </span>
      <span className="flex flex-col items-center gap-px text-center whitespace-nowrap">
        <span className="font-medium">
          {output.label}
          {output.note && <span className="font-mono text-label font-normal text-muted"> · {output.note}</span>}
        </span>
        <span className="font-mono text-label text-muted">
          {output.w} × {output.h}
        </span>
        {source && <span className="font-mono text-label text-muted">{source}</span>}
        {warning && <span className="text-label text-danger">{warning}</span>}
      </span>
    </GridListItem>
  )
}

// Apple’s icon shape: a continuous corner, not a circular one, which starts 1.52866 radii along each side and eases in.
// The points are those PaintCode measured from UIBezierPath, at the 180 on 1024 radius iOS icons use, drawn in a unit
// square so one clip path fits every board
const iosMask = (() => {
  const r = 180 / 1024
  const k = (n: number) => +(n * r).toFixed(5)
  const corner = (turn: (x: number, y: number) => [number, number]) => {
    const p = (x: number, y: number) => turn(x, y).join(' ')
    return `L${p(1 - k(1.52866), 0)} C${p(1 - k(1.08849), 0)} ${p(1 - k(0.8684), 0)} ${p(1 - k(0.66993), k(0.0696))} C${p(1 - k(0.37253), k(0.18476))} ${p(1 - k(0.18476), k(0.37253))} ${p(1 - k(0.0696), k(0.66993))} C${p(1, k(0.8684))} ${p(1, k(1.08849))} ${p(1, k(1.52866))}`
  }
  // Each corner is the top right’s, turned a quarter at a time about the square’s centre
  const turns: ((x: number, y: number) => [number, number])[] = [(x, y) => [x, y], (x, y) => [1 - y, x], (x, y) => [1 - x, 1 - y], (x, y) => [y, 1 - x]]
  return `M${k(1.52866)} 0 ${turns.map(corner).join(' ')} Z`
})()

/** The iOS mask, once, for every board’s clip path to point at */
function Masks() {
  return (
    <svg aria-hidden="true" width="0" height="0" className="absolute">
      <clipPath id="ios-mask" clipPathUnits="objectBoundingBox">
        <path d={iosMask} />
      </clipPath>
    </svg>
  )
}

const frame = tv({
  slots: {
    base: 'relative block max-w-full md:max-w-none',
    canvas: 'block h-auto max-w-full md:max-w-none',
  },
  variants: {
    mask: {
      ios: { canvas: '[clip-path:url(#ios-mask)]' },
      maskable: { base: 'overflow-hidden' },
    },
    isZoomed: {
      true: { canvas: '[image-rendering:pixelated]' },
    },
  },
})

function Frame({ output, width, mask, isZoomed }: { output: Output; width: number; mask?: string; isZoomed?: boolean }) {
  const slots = frame({ mask: mask as 'ios' | 'maskable' | undefined, isZoomed })
  return (
    <span className={slots.base()}>
      <canvas ref={useFrame(output.id)} width={output.w} height={output.h} style={{ width }} className={slots.canvas()} />
      {mask === 'maskable' && (
        // loupe-lint-ignore: Android’s safe zone, a tenth in, with all outside it dimmed
        <span className="pointer-events-none absolute inset-[10%] rounded-full shadow-[0_0_0_999px_color-mix(in_oklab,var(--color-paper)_55%,transparent)] outline outline-ink outline-dashed" />
      )}
    </span>
  )
}

function HeadCode({ code }: { code: string }) {
  const [label, setLabel] = useState('Copy')
  const pre = useRef<HTMLPreElement>(null)
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)
  useEffect(() => () => clearTimeout(timer.current), [])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code)
      setLabel('Copied')
    } catch {
      if (pre.current) getSelection()?.selectAllChildren(pre.current)
      setLabel('Selected')
    }
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setLabel('Copy'), 1500)
  }

  return (
    <section className="flex flex-col gap-2.5">
      <div className="flex items-center justify-between gap-2">
        <h2 className={heading}>HTML</h2>
        <Button variant="secondary" size="small" onPress={copy}>
          {label}
        </Button>
      </div>
      <pre ref={pre} className="max-w-3xl overflow-x-auto rounded-lg border border-bleed/8 bg-panel px-4 py-3.5 font-mono text-label leading-relaxed">
        {code}
      </pre>
    </section>
  )
}
