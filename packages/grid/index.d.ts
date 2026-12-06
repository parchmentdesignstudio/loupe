export interface GridCommand {
  id: string
  /** What it does, as a menu would list it, such as Open Grid */
  name: string
  /** Its shortcut, if it has one, such as ⌥G */
  keys?: string
  run(): void
}

export interface Grid {
  /** Opens or closes Grid, or switches it when called with nothing */
  toggle(on?: boolean): void
  readonly active: boolean
  /** The changes so far: how many, and the text Copy changes gives */
  changes(): { count: number; text: string }
  /** What Grid can be asked to do just now, for a site's own menu of commands. A grid:change event on the window says when to ask again, and its detail is { failed: true } where Grid couldn't be loaded */
  commands(): GridCommand[]
}

export interface GridOptions {
  /** Grid's own button, at the foot of the page. On unless the site opens Grid another way */
  launcher?: boolean
  /** The keys that open and close it, such as 'alt+g' or 'cmd+shift+l', or false for none */
  shortcut?: string | false
  /** A JSON file of the site's own presets for a new section, such as '/grid-presets.json': an array of { name, cells }, each cell's width in twelfths of the row */
  presets?: string
}

/** Puts Grid on the page: its shortcut straight away, and the tool itself when it’s first opened */
export function mount(options?: GridOptions & { onToggle?: (on: boolean) => void }): Grid

/** Vite plugin: Grid on every page of the dev server */
export function grid(options?: GridOptions): { name: string }

/** Astro integration: Grid in the dev toolbar */
export default function astro(options?: Pick<GridOptions, 'shortcut' | 'presets'>): { name: string; hooks: Record<string, unknown> }

declare global {
  interface Window {
    /** There while Grid is on the page, which is only in development */
    parchmentGrid?: Grid
  }
}
