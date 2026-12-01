# Device

Pages of devices and their screens, in projects, for case studies. It starts from mcknny’s Mockup component: its 1776 × 1152 artboard, its phone and desktop frames, its row of phones 57 apart and its wireframes. Then it adds current phones, tablets, laptops and a display, drawn to the same build.

## Running it

From Loupe’s root:

```sh
pnpm install
pnpm device
```

It opens on http://localhost:5190. Your work saves in the browser as you go: the projects and pages in local storage, and screenshots in IndexedDB.

## Using it

- The sidebar on the left holds projects, each a run of pages, as `project-01` with `project-01-01`, `project-01-02` and on. Each page is one artboard, and exports as one image named for it. The plus beside a project adds a page with the artboard of the one open, and each row’s menu renames, duplicates or deletes it. Drag pages to reorder them, or into another project. Renaming a project renames the pages named for it.
- A screenshot covers its device’s screen from its top. Scroll over a selected device to move the screenshot up and down it, or set its offset in the inspector, in the screen’s points, or step a screen at a time.
- Duplicate image, in the tools beside the pages, copies the page open to just after it, with each screenshot a screen further down, less the overlap, where it can go. Press it again and again to take a long page through as many images as it needs, each starting where the last ended. Once the screenshots are at their bottoms, or there are none, it’s a plain copy.
- The artboard fits the view, and keeps fitting it as the window changes, or zooms to 50%, 100% or 200% to check it at a screen’s real size. Zoomed in, scroll to see the rest. There’s no panning beyond the artboard.
- Add device, the + at the top of the tools beside the pages, adds mcknny’s phone. The inspector changes it to any other device.
- Drop a screenshot onto a device for its screen, or onto the canvas for a new device of the model it fits. Pasting works too, and double-clicking a device picks a file.
- Devices sit in a centred row that lays itself out, as a flexbox would, 57 apart. Drag one along the row, or move it with the arrow keys, and resize it from a corner. Too many for the artboard run over both edges alike.
- With nothing selected, the inspector sets the artboard’s size and fill, and its layout: automatic, with the gap, or free, to place devices anywhere with the grid, columns and guides.
- Export the page as a PNG at 1x, 2x or 3x, or every page of its project into a folder you choose. A clear artboard exports clear, as mcknny’s composed images are.

Light and dark switch the frames between mcknny’s two sets, for a light page or a dark one.

### Snapping

With the layout free, a drag snaps to whatever is within 6 points on screen:

- the artboard’s edges and centre
- other devices’ edges, centres and the spacing between them
- guides, which drag out of the rulers and back into them to go
- columns, while they’re shown
- the grid, 8 by default, when nothing else is near

Hold ⌘ to place something freely, or shift to keep to one axis. The magnet in the tools turns snapping off.

### Shortcuts

| Keys | Does |
|---|---|
| Page up, page down | The page before, the page after |
| ⇧⌘D | Duplicate image |
| ⌘Z, ⇧⌘Z | Undo, redo |
| ⌘C, ⌘V | Copy and paste devices, or paste a screenshot |
| ⌘D, ⌫ | Duplicate, delete |
| Alt and drag | Drags a copy |
| ←, → | Along the row, or with shift, to either end |
| Arrows, free | Nudge a point, or a grid step with shift |
| ⌘], ⌘[ | Forward, backward: along the row, or up and down the stack when free. With alt, to either end |
| ⇧1, ⇧2, ⇧0 | Zoom to fit, to the selection, to 100% |
| ⌘+, ⌘− | Zoom in, out |
| `⌘'` | Grid |
| ⇧G | Columns |
| ⇧R | Rulers |
| ⇧⌘E | Export at 2x |

## Screens

Screens are sized in points, and the inspector says what to capture each one at. mcknny’s two match its screenshot script, `npm run screenshot` in mcknny: the phone is 404 × 906 at 3x, with the top 62 left for the status bar, and the desktop 1440 × 868 at 2x.

## Where things are

| Path | What’s there |
|---|---|
| `src/devices/models.ts` | Every device, with its screen in points |
| `src/devices/frames.ts` | The frames: mcknny’s SVGs for its phone and desktop, and the rest drawn to the same build |
| `src/devices/frames/` | mcknny’s frames, from its `src/assets/images/devices` |
| `src/devices/device-view.tsx` | A device in layers: frame, screen, status bar, then its island or notch |
| `src/editor/document.ts` | Projects, pages, each page’s artboard, the row that lays itself out, and the crops, with its tests beside it |
| `src/editor/snapping.ts` | What a drag snaps to, with its tests beside it |
| `src/editor/pages.tsx` | The projects and pages in the sidebar, with the crops’ tests in `pages.test.ts` |
| `src/editor/canvas.tsx` | Zooming, selecting, dragging, and scrolling a screenshot |
| `src/editor/toolbar.tsx` | The title over the pages, the column of tools beside them, and the zoom, appearance and export over the inspector |
| `src/editor/overlay.tsx` | The grid, columns, guides, selection and snap lines, drawn at the screen’s size |
| `src/editor/export.ts` | The PNG, drawn as the canvas shows it |
| `src/ui/icon.tsx` | Loupe’s icons, with Lucide standing in for those it doesn’t have yet |
| `../shared` | Parchment’s mark and the tool’s name, and the appearance menu, shared with Favicon |
| `src/ui/controls.tsx` | The few controls Loupe’s `packages/ui` doesn’t have yet, as the toolbar and inspector take the rest from it |

To add a device, list it in `models.ts` with its screen size in points, then give it a spec in `frames.ts`: a phone, tablet, laptop or display, with its screen’s corner radius and bezel.

Icons come straight from Loupe’s `packages/icons`, so a new icon shows here as soon as it’s built, before it’s released. Lucide stands in for any Loupe doesn’t have, under the name Loupe would give it, so each switches over once it’s drawn.

`pnpm test` runs the tests, for the row and for snapping.

`LOG.md` keeps a running log of changes while the tool is being simplified, with any controls that are in two places until one goes.
