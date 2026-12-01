import type { Tone } from '../devices/frames'
import { layoutOf } from '../devices/frames'
import { modelById, upright, type Orientation, type Theme } from '../devices/models'
import { round, type Axis, type Rect } from './geometry'

export type StatusBar = Tone | 'none'

export interface Device {
  id: string
  model: string
  orientation: Orientation
  /** Its top left on the artboard */
  x: number
  y: number
  /** How wide it shows. Its height follows from its frame */
  width: number
  /** The screenshot, by its id in the image store */
  screen: string | null
  /** Where the screenshot’s top sits against the screen’s, in the screen’s points: 0 or less, as it scrolls up */
  offset: number
  statusBar: StatusBar
}

export interface Guide {
  id: string
  /** x runs down the artboard at value, y runs across it */
  axis: Axis
  value: number
}

/** Devices in a centred row that lays itself out, or each where it’s put */
export type Layout = 'row' | 'free'

export interface Artboard {
  width: number
  height: number
  /** A colour, or null to leave it clear */
  fill: string | null
  layout: Layout
  /** Between devices in the row */
  gap: number
}

export interface Doc {
  version: 1
  artboard: Artboard
  theme: Theme
  /** From the back to the front, and in the row, from left to right */
  devices: Device[]
  guides: Guide[]
}

/** A page is one artboard, and one image when it’s exported, named for the page */
export interface Page {
  id: string
  name: string
  doc: Doc
}

export interface Project {
  id: string
  name: string
  pages: Page[]
}

export interface Library {
  version: 2
  projects: Project[]
}

const two = (value: number) => String(value).padStart(2, '0')

/** The next number along, after the highest a name ending in one has, as project-03 after project-02 */
function nextNumber(names: string[], prefix: string): number {
  const numbers = names.map((name) => (name.startsWith(prefix) ? Number(name.slice(prefix.length)) : NaN)).filter(Number.isInteger)
  return Math.max(0, ...numbers) + 1
}

export function nextProjectName(library: Library): string {
  return `project-${two(nextNumber(library.projects.map((project) => project.name), 'project-'))}`
}

export function nextPageName(project: Project): string {
  return `${project.name}-${two(nextNumber(project.pages.map((page) => page.name), `${project.name}-`))}`
}

export function createPage(project: Project, doc: Doc): Page {
  return { id: id(), name: nextPageName(project), doc }
}

/** A page with the one before’s artboard and theme, without its devices or guides */
export function blankDoc(like: Doc | null): Doc {
  if (!like) return defaultDoc()
  return { version: 1, artboard: like.artboard, theme: like.theme, devices: [], guides: [] }
}

export function createProject(library: Library, doc: Doc): Project {
  const project: Project = { id: id(), name: nextProjectName(library), pages: [] }
  return { ...project, pages: [createPage(project, doc)] }
}

export function defaultLibrary(doc: Doc = defaultDoc()): Library {
  const empty: Library = { version: 2, projects: [] }
  return { ...empty, projects: [createProject(empty, doc)] }
}

export function pages(library: Library): Page[] {
  return library.projects.flatMap((project) => project.pages)
}

export function findPage(library: Library, pageId: string): { project: Project; page: Page } | null {
  for (const project of library.projects) {
    const page = project.pages.find((each) => each.id === pageId)
    if (page) return { project, page }
  }
  return null
}

export function withPageDoc(library: Library, pageId: string, doc: Doc): Library {
  return {
    ...library,
    projects: library.projects.map((project) =>
      project.pages.some((page) => page.id === pageId) ? { ...project, pages: project.pages.map((page) => (page.id === pageId ? { ...page, doc } : page)) } : project,
    ),
  }
}

/** Renamed, a project takes its pages that were named for it along, so project-01-02 becomes acme-02 */
export function renameProject(project: Project, name: string): Project {
  const before = `${project.name}-`
  return { ...project, name, pages: project.pages.map((page) => (page.name.startsWith(before) ? { ...page, name: `${name}-${page.name.slice(before.length)}` } : page)) }
}

export interface Settings {
  snap: boolean
  /** Snap to the artboard and other devices, their edges, centres and spacing */
  objects: boolean
  grid: { size: number; visible: boolean; snap: boolean }
  /** Shown columns snap too */
  columns: { count: number; gutter: number; margin: number; visible: boolean }
  /** Shown guides snap too */
  guides: boolean
  rulers: boolean
  inspector: boolean
  pages: boolean
  /** What a screen further down keeps of the one before, in the screen’s points */
  overlap: number
}

/** mcknny’s composed images, which its Mockup lays devices out on */
export const CANVAS = { width: 1776, height: 1152 }

/** mcknny’s artboard, with its devices in a row 57 apart, as its Mockup sets them */
export const defaultArtboard: Artboard = { ...CANVAS, fill: null, layout: 'row', gap: 57 }

export const id = () => crypto.randomUUID()

export function heightOf(device: Pick<Device, 'model' | 'orientation' | 'width'>): number {
  const layout = layoutOf(device.model, device.orientation)
  return (device.width * layout.height) / layout.width
}

export function rectOf(device: Device): Rect {
  return { x: device.x, y: device.y, width: device.width, height: heightOf(device) }
}

export function createDevice(model: string, values: Partial<Device> = {}): Device {
  return {
    id: id(),
    model,
    orientation: upright(modelById(model)),
    x: 0,
    y: 0,
    width: 380,
    screen: null,
    offset: 0,
    statusBar: 'dark',
    ...values,
  }
}

/**
 * How wide a device starts: as tall as mcknny’s phones on its canvas, 808
 * of 1152, unless that’s wider than three quarters of the artboard. Its
 * phone comes out 380 wide and its desktop 1326, as its Mockup has them
 */
export function startingWidth(model: string, orientation: Orientation, artboard: Pick<Artboard, 'width' | 'height'>): number {
  const layout = layoutOf(model, orientation)
  const scale = Math.min(artboard.width / CANVAS.width, artboard.height / CANVAS.height)
  const height = ((380 * 936) / 440) * scale
  return round(Math.min((height * layout.width) / layout.height, artboard.width * 0.75))
}

/**
 * Lays devices out as a centred flexbox would: in a row, each its own size
 * and the gap apart, centred across and down the artboard. More than fit
 * run over both edges alike. Free devices stay where they are
 */
export function flow(doc: Doc): Doc {
  const { layout, gap, width, height } = doc.artboard
  if (layout !== 'row') return doc
  const span = doc.devices.reduce((total, device) => total + device.width, 0) + Math.max(0, doc.devices.length - 1) * gap
  let left = (width - span) / 2
  let moved = false
  const devices = doc.devices.map((device) => {
    const x = round(left)
    const y = round((height - heightOf(device)) / 2)
    left += device.width + gap
    if (x === device.x && y === device.y) return device
    moved = true
    return { ...device, x, y }
  })
  return moved ? { ...doc, devices } : doc
}

export interface Size {
  width: number
  height: number
}

/** How far a screenshot scrolls: its height as it covers the screen, less the screen’s */
export function scrollRange(device: Pick<Device, 'model' | 'orientation'>, image: Size): number {
  const { screen } = layoutOf(device.model, device.orientation)
  const cover = Math.max(screen.width / image.width, screen.height / image.height)
  return Math.max(0, round(image.height * cover - screen.height))
}

export function clampOffset(offset: number, range: number): number {
  return round(Math.min(0, Math.max(-range, offset)))
}

export function screenHeight(device: Pick<Device, 'model' | 'orientation'>): number {
  return layoutOf(device.model, device.orientation).screen.height
}

/** A copy of a page, with its own ids, so the two select and change apart */
export function copyDoc(doc: Doc): Doc {
  return { ...doc, devices: doc.devices.map((device) => ({ ...device, id: id() })), guides: doc.guides.map((guide) => ({ ...guide, id: id() })) }
}

/**
 * A copy of the page, with each screenshot that can go further scrolled on
 * by a screen, less the overlap, as far as its bottom
 */
export function duplicateImage(doc: Doc, sizes: Map<string, Size>, overlap: number): Doc {
  const devices = doc.devices.map((device) => {
    const size = device.screen ? sizes.get(device.screen) : undefined
    if (!size) return device
    return { ...device, offset: clampOffset(device.offset - Math.max(1, screenHeight(device) - overlap), scrollRange(device, size)) }
  })
  return copyDoc({ ...doc, devices })
}

/** From left to right, by their middles */
export function byPosition(devices: Device[]): Device[] {
  return devices.toSorted((a, b) => a.x + a.width / 2 - (b.x + b.width / 2))
}

/** Where in a row something dropped at x goes: after every device whose middle it’s past */
export function slotAt(devices: Device[], x: number): number {
  return devices.filter((device) => device.x + device.width / 2 < x).length
}

type Screen = Pick<Device, 'screen' | 'statusBar'>

// mcknny’s wireframes, from its Mockup stories
const samples: Record<'phone' | 'desktop', Screen[]> = {
  phone: [
    { screen: 'sample:phone-home', statusBar: 'dark' },
    { screen: 'sample:phone-list', statusBar: 'dark' },
    { screen: 'sample:phone-dark', statusBar: 'light' },
  ],
  desktop: [{ screen: 'sample:desktop-home', statusBar: 'dark' }],
}

const wide = (model: string) => ['laptop', 'desktop'].includes(modelById(model).kind)

/** A wireframe the shape of another model’s screen, for a device changing to it */
export function sampleFor(device: Device, model: string): Screen {
  const { screen, statusBar } = device
  if (!screen?.startsWith('sample:') || wide(device.model) === wide(model)) return { screen, statusBar }
  return wide(model) ? samples.desktop[0] : samples.phone[0]
}

/** Three phones, as mcknny’s Mockup lays them out, with its wireframes on their screens */
export function defaultDoc(): Doc {
  const width = startingWidth('phone', 'portrait', defaultArtboard)
  const devices = samples.phone.map((sample) => createDevice('phone', { ...sample, width }))
  return flow({ version: 1, artboard: defaultArtboard, theme: 'light', devices, guides: [] })
}

export const defaultSettings: Settings = {
  snap: true,
  objects: true,
  grid: { size: 8, visible: false, snap: true },
  columns: { count: 12, gutter: 32, margin: 64, visible: false },
  guides: true,
  rulers: true,
  inspector: true,
  pages: true,
  overlap: 0,
}

/** The edges of the layout columns across the artboard */
export function columnEdges(artboard: Artboard, columns: Settings['columns']): { x: number; width: number }[] {
  const { count, gutter, margin } = columns
  const width = (artboard.width - 2 * margin - (count - 1) * gutter) / count
  if (count < 1 || width <= 0) return []
  return Array.from({ length: count }, (_, index) => ({ x: margin + index * (width + gutter), width }))
}

export const artboardSizes = [
  { name: 'Case study', width: 1776, height: 1152 },
  { name: 'Shot, 4:3', width: 1600, height: 1200 },
  { name: 'Wide, 16:9', width: 1920, height: 1080 },
  { name: 'Square', width: 1080, height: 1080 },
  { name: 'Portrait, 4:5', width: 1080, height: 1350 },
  { name: 'Social card', width: 1200, height: 630 },
]

// mcknny’s backgrounds, opaque: its page, and the cards its Mockup stories
// sit on, olive-200 over the page and olive-900 over the dark page. React Aria’s
// colours can’t read oklch or none, so each swatch shows the nearest hex
export const fills = [
  { name: 'None', value: null, swatch: '#0000' },
  { name: 'White', value: '#fff', swatch: '#fff' },
  { name: 'Page', value: 'oklch(98.3% 0.004 130.6)', swatch: '#f8faf7' },
  { name: 'Card', value: 'oklch(90.5% 0.009 130.6)', swatch: '#dde1db' },
  { name: 'Pearl', value: 'oklch(94.9% 0.009 26)', swatch: '#f4eceb' },
  { name: 'Dark card', value: 'oklch(28.5% 0.038 132.5)', swatch: '#232e1a' },
  { name: 'Dark page', value: 'oklch(17.3% 0.027 148)', swatch: '#081309' },
]
