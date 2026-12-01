import { useEffect } from 'react'
import { Canvas } from './editor/canvas'
import { prune } from './editor/images'
import { Inspector } from './editor/inspector'
import { Pages } from './editor/pages'
import { installShortcuts } from './editor/shortcuts'
import { get, useStore } from './editor/store'
import { Title, Tools, ViewBar } from './editor/toolbar'
import { cx } from './ui/controls'

export function App() {
  const inspector = useStore((state) => state.settings.inspector)
  const pages = useStore((state) => state.settings.pages)

  useEffect(() => installShortcuts(), [])

  // Screenshots no device uses any more go, once a session starts
  useEffect(() => {
    const devices = get().library.projects.flatMap((project) => project.pages.flatMap((page) => page.doc.devices))
    const used = new Set(devices.flatMap((device) => (device.screen ? [device.screen] : [])))
    void prune(used).catch(() => {})
  }, [])

  return (
    // As Paper: the pages, a column of tools, the canvas as a card on the ground, then the view over the inspector
    <div className="flex h-full text-control select-none [&_input]:select-text">
      {pages && (
        <aside aria-label="Projects and pages" className="flex w-56 shrink-0 flex-col">
          <Title />
          <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
            <Pages />
          </div>
        </aside>
      )}
      {/* The same hairline as the separators in the tools, from top to bottom */}
      {pages && <span aria-hidden="true" className="my-2 w-px shrink-0 bg-bleed/8" />}
      <Tools />
      <main className={cx('my-2 flex min-w-0 flex-1 overflow-hidden rounded-xl bg-panel shadow-panel [--bleed:var(--panel-bleed)]', !inspector && 'mr-2')}>
        <Canvas />
      </main>
      {inspector && (
        <aside aria-label="Inspector" className="flex w-72 shrink-0 flex-col">
          <ViewBar />
          <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
            <Inspector />
          </div>
        </aside>
      )}
    </div>
  )
}
