import { useSyncExternalStore } from 'react'
import {
  byPosition,
  createDevice,
  defaultArtboard,
  defaultLibrary,
  defaultSettings,
  findPage,
  flow,
  pages,
  withPageDoc,
  type Device,
  type Doc,
  type Library,
  type Settings,
} from './document'
import type { Rect } from './geometry'
import type { SnapGap, SnapLine } from './snapping'

export interface Viewport {
  /** Where the artboard’s top left is on screen */
  x: number
  y: number
  zoom: number
}

/** Where the document was, for undo: the pages, and the page a change was on */
export interface Snapshot {
  library: Library
  page: string
}

export interface State {
  library: Library
  /** The page open */
  page: string
  /** The open page’s artboard and devices, kept in the library as it changes */
  doc: Doc
  settings: Settings
  selection: string[]
  viewport: Viewport
  /** The artboard fits the view, and keeps fitting it as that changes */
  fit: boolean
  /** The canvas’s size on screen */
  view: { width: number; height: number }
  hovered: string | null
  /** A device a file is being dragged over */
  dropTarget: string | null
  snaps: { lines: SnapLine[]; gaps: SnapGap[] } | null
  marquee: Rect | null
  /** A guide being dragged, to label */
  activeGuide: string | null
  /** A drag is under way, so hover holds off */
  busy: boolean
  past: Snapshot[]
  future: Snapshot[]
}

const DOC_KEY = 'device:document'
const LIBRARY_KEY = 'device:library'
const PAGE_KEY = 'device:page'
const SETTINGS_KEY = 'device:settings'
const HISTORY = 200

function read(key: string): unknown {
  try {
    const stored = localStorage.getItem(key)
    return stored ? JSON.parse(stored) : null
  } catch {
    return null
  }
}

// What earlier versions saved that this one has no more: names, and hiding
// and locking from the layers panel, so nothing hidden stays out of reach
type Saved = Device & { name?: unknown; hidden?: unknown; locked?: unknown }

function loadDoc(stored: Doc): Doc {
  const artboard = { ...defaultArtboard, ...stored.artboard }
  const devices = (stored.devices as Saved[]).map(({ name, hidden, locked, ...device }) => createDevice(device.model, device))
  return flow({ ...stored, version: 1, artboard, guides: stored.guides ?? [], devices: artboard.layout === 'row' ? byPosition(devices) : devices })
}

const isDoc = (value: unknown): value is Doc => {
  const doc = value as Doc | null
  return doc?.version === 1 && Array.isArray(doc.devices) && !!doc.artboard
}

/** The pages saved, or the single artboard saved before there were pages, as the first page of the first project */
function loadLibrary(): Library {
  const stored = read(LIBRARY_KEY) as Library | null
  if (stored?.version === 2 && Array.isArray(stored.projects)) {
    const projects = stored.projects
      .map((project) => ({ ...project, pages: project.pages.filter((page) => isDoc(page.doc)).map((page) => ({ ...page, doc: loadDoc(page.doc) })) }))
      .filter((project) => project.pages.length > 0)
    if (projects.length > 0) return { version: 2, projects }
  }
  const single = read(DOC_KEY)
  return isDoc(single) ? defaultLibrary(loadDoc(single)) : defaultLibrary()
}

function loadSettings(): Settings {
  const stored = (read(SETTINGS_KEY) ?? {}) as Partial<Settings> & { panels?: { right?: boolean } }
  const { panels, ...rest } = stored
  return {
    ...defaultSettings,
    ...rest,
    grid: { ...defaultSettings.grid, ...stored.grid },
    columns: { ...defaultSettings.columns, ...stored.columns },
    inspector: stored.inspector ?? panels?.right ?? defaultSettings.inspector,
  }
}

const library = loadLibrary()
const firstPage = findPage(library, String(read(PAGE_KEY))) ? String(read(PAGE_KEY)) : pages(library)[0].id

let state: State = {
  library,
  page: firstPage,
  doc: findPage(library, firstPage)!.page.doc,
  settings: loadSettings(),
  selection: [],
  viewport: { x: 0, y: 0, zoom: 0.5 },
  fit: true,
  view: { width: 0, height: 0 },
  hovered: null,
  dropTarget: null,
  snaps: null,
  marquee: null,
  activeGuide: null,
  busy: false,
  past: [],
  future: [],
}

const listeners = new Set<() => void>()

export function get(): State {
  return state
}

/** Changes the state. A change to the open page’s document is kept in the library too */
export function set(patch: Partial<State>) {
  const next = { ...state, ...patch }
  if (patch.doc && findPage(next.library, next.page)?.page.doc !== patch.doc) next.library = withPageDoc(next.library, next.page, patch.doc)
  state = next
  for (const listener of listeners) listener()
}

export function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => void listeners.delete(listener)
}

export function useStore<T>(selector: (state: State) => T): T {
  return useSyncExternalStore(subscribe, () => selector(state))
}

/** Drops anything selected that’s no longer there, such as after an undo */
function kept(doc: Doc, selection: string[]) {
  return selection.filter((id) => doc.devices.some((device) => device.id === id))
}

const snapshot = (): Snapshot => ({ library: state.library, page: state.page })

const remember = (before: Snapshot) => ({ past: [...state.past, before].slice(-HISTORY), future: [] })

/** Changes the open page as one step to undo, laying out the row afresh */
export function change(recipe: (doc: Doc) => Doc) {
  const before = state.doc
  const after = flow(recipe(before))
  if (after === before) return
  set({ doc: after, ...remember(snapshot()), selection: kept(after, state.selection) })
}

/** Changes the pages as one step to undo, and opens a page, the one open unless it’s gone */
export function changeLibrary(recipe: (library: Library) => Library, open?: string) {
  const before = snapshot()
  const library = recipe(state.library)
  if (library === state.library && (!open || open === state.page)) return
  const page = open && findPage(library, open) ? open : findPage(library, state.page) ? state.page : pages(library)[0].id
  const doc = findPage(library, page)!.page.doc
  set({ library, page, doc, ...(library === state.library ? {} : remember(before)), selection: page === state.page ? kept(doc, state.selection) : [] })
}

/** Opens a page, which is no step to undo */
export function openPage(page: string) {
  const found = findPage(state.library, page)
  if (!found || page === state.page) return
  set({ page, doc: found.page.doc, selection: [], hovered: null })
}

function restore(to: Snapshot, past: Snapshot[], future: Snapshot[]) {
  const doc = findPage(to.library, to.page)!.page.doc
  set({ library: to.library, page: to.page, doc, past, future, selection: to.page === state.page ? kept(doc, state.selection) : [] })
}

// A drag changes the document many times over, from where it started, and
// is one step to undo once it ends. It lays out the row itself, as what’s
// being dragged follows the pointer rather than its place
let gestureStart: { doc: Doc; snapshot: Snapshot } | null = null

export function beginGesture() {
  gestureStart = { doc: state.doc, snapshot: snapshot() }
}

export function gestureUnderWay() {
  return gestureStart !== null
}

export function previewGesture(recipe: (doc: Doc) => Doc) {
  if (gestureStart) set({ doc: recipe(gestureStart.doc) })
}

export function endGesture() {
  if (gestureStart && state.doc !== gestureStart.doc) set(remember(gestureStart.snapshot))
  gestureStart = null
}

export function cancelGesture() {
  if (gestureStart) set({ doc: gestureStart.doc, selection: kept(gestureStart.doc, state.selection) })
  gestureStart = null
}

// Undoing goes back to the page the change was on
export function undo() {
  const previous = state.past.at(-1)
  if (!previous) return
  restore(previous, state.past.slice(0, -1), [{ library: state.library, page: previous.page }, ...state.future])
}

export function redo() {
  const [next, ...future] = state.future
  if (!next) return
  restore(next, [...state.past, { library: state.library, page: next.page }], future)
}

export function updateSettings(recipe: (settings: Settings) => Settings) {
  set({ settings: recipe(state.settings) })
}

// Saves the document and settings a moment after they change
let saving: ReturnType<typeof setTimeout> | undefined
let saved = { library: state.library, page: state.page, settings: state.settings }

subscribe(() => {
  if (state.library === saved.library && state.page === saved.page && state.settings === saved.settings) return
  clearTimeout(saving)
  saving = setTimeout(() => {
    try {
      if (state.library !== saved.library) localStorage.setItem(LIBRARY_KEY, JSON.stringify(state.library))
      if (state.page !== saved.page) localStorage.setItem(PAGE_KEY, JSON.stringify(state.page))
      if (state.settings !== saved.settings) localStorage.setItem(SETTINGS_KEY, JSON.stringify(state.settings))
    } catch {
      // Private browsing, or full: the work carries on unsaved
    }
    saved = { library: state.library, page: state.page, settings: state.settings }
  }, 300)
})
