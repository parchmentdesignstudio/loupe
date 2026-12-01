# Log

Steve is simplifying the tool one change at a time, to make it more automatic. Nothing comes out until a change settles, since a later idea may build on an earlier one. Where something new repeats a control, both stay, and the overlap is listed here until one goes for good.

Each change is trying, settled or dropped.

## Overlaps to settle

| Control | Where it was | Repeated in |
|---|---|---|
| Undo, redo | Top toolbar | Floating toolbar, from 1 |
| Placing devices | Free, with snapping, the grid, columns and guides | The automatic row, from 2. Free stays under Layout for now, until Steve has used the row |

## Changes

### 1. Floating toolbar

27 October 2026 · Trying

Asked for: a floating toolbar along the bottom that repeats some of the quick actions at the top left, with an action that adds a new device with its defaults. The top toolbar stays as it is.

- It floats over the bottom of the canvas, centred on what’s in view: select, pan, Add device, undo, redo
- Add device puts mcknny’s phone in the middle of the view, 380 wide as its Mockup has it, and selects it, as a click in the library did. With the row from 2, it goes into the row instead
- Where a device already sits about there, as the middle of mcknny’s three does, the new one steps on by 24 rather than hiding it. Before, only an exact match stepped on, which snapping to the grid rarely left. This is free placing only, from 2
- Adding a device, in any way, switches back to select, so it’s ready to move
- Snapping, grid, columns and rulers stay at the top only
- Both toolbars share the same select, pan, undo and redo buttons, so either set can go without touching the other

### 2. Automatic row

27 October 2026 · Trying

Asked for: devices that set themselves out like an automatic flexbox, centred and fitting what they can. Adding a few, or changing one to a desktop, may run over the artboard, and that’s up to Steve. Then mcknny’s layout buttons can go.

- Devices sit in a row, each its own size, 57 apart as mcknny’s Mockup has them, centred across and down the artboard. Too many run over both edges alike
- Anything that changes a device lays the row out afresh: adding, removing, resizing, changing its model, turning a tablet, undoing
- Add device goes in after the selection, or at the end. A screenshot dropped on the canvas goes in where it lands
- Dragging a device moves it along the row: the rest make room, and it settles into its place when let go. The arrow keys move it one along, or to either end with shift, as ⌘[ and ⌘] do
- Resizing from a corner grows it about its middle
- Changing a device with one of mcknny’s wireframes from a phone to a laptop or desktop swaps in the desktop wireframe, and back
- The inspector’s Layout is Automatic or Free, with the gap. In the row, a device shows its size without a position, and Arrange moved it left or right rather than lining it up, until 5 took Arrange out of the row
- Free keeps the old way: each device where it’s put, snapping to the others, the grid and guides. The grid, columns, guides and snapping settings only show with Free
- Removed: mcknny’s layouts, Three phones, Two phones, One phone, Cropped phone and Desktop. The row makes all but Cropped phone, a phone 1072 wide from 187 down and cut off by the bottom edge, which Free can still do by hand

### 3. No layers or devices panel

27 October 2026 · Trying

Asked for: the left panel to go, as shortcuts are enough and there’ll never be hundreds of layers.

- Removed: the layers list, with selecting, renaming, hiding and locking from it, and the device library, with its click or drag to add any model
- Hide and lock went with it, ⇧⌘H and ⇧⌘L too: with the list gone, nothing could bring a device back. Any device saved hidden or locked shows again
- Adding a particular model is now Add device, then picking the model in the inspector. A screenshot dropped on the canvas still becomes the model it fits
- Seven Lucide stand-ins aren’t needed any more: iphone, ipad, laptopcomputer, eye, eye-slash, lock and lock-open

### 4. No start again

27 October 2026 · Trying

Asked for: the start again section to go, as it isn’t needed.

- Removed: Start again at the foot of the inspector, which put mcknny’s three phones back on its artboard
- With nothing saved, the tool still opens on those three phones

### 5. No arrange panel in the row

27 October 2026 · Trying

Asked for: the arrange panel to go.

- Gone from the row: moving along it, duplicating and deleting all have shortcuts, ←, →, ⌘D and ⌫, and a device drags along the row too
- Free keeps it, as lining up and spacing evenly have no shortcuts. It goes if Free does

### 6. Controls from @parchment/ui

9 November 2026 · Trying

Asked for: the toolbar, inspector and menus rebuilt with Loupe’s own components from `packages/ui`, used as they are, to find what the library is missing. The canvas, devices, frames and export stay as they were.

- Select and pan, the theme, orientation, status bar and layout are each a `ToggleButtonGroup`. Snapping, grid, columns and rulers are one group that takes several at once, and the inspector button is a `ToggleButton`
- Undo, redo, zooming out and in, and the arrange buttons are ghost circle `Button`s, with a `Tooltip` for the name and shortcut that `title` gave before. Add device, Choose, Remove and Clear are `Button`s too
- Zoom and export open a `Menu` from a `MenuTrigger`, rather than the browser’s popover
- The model and the artboard’s size are a `Select`, with the models under a heading for each kind. A mix of models shows Mixed, and a size that isn’t one of the presets shows Custom
- The artboard’s size, the gap, the grid and the columns are `NumberField`s, with a label above each and buttons to step it. The checkboxes are `Switch`es, as each takes effect at once
- The type and colours are the library’s: Elza Round at its sizes, with Auger Mono for section titles, from Adobe Fonts kit peo4gpu, which has both. A dark system sets the library’s colours from mcknny’s olive and pearl
- The inspector is 288 wide, up from 256, as the library’s fields have 16px text and their buttons inside
- Still local: a device’s position and size, as the library’s `NumberField` steps to whole multiples, which a height worked out from the width falls just short of, so it never steps up. Sections, notes and dividers, the screenshot’s thumbnail and the fill swatches are local too, as the library has nothing like them yet
- A control focused by a click gives Space and the arrows back to the canvas, so Space still pans and the arrows still move devices after clicking a button. An open list or menu keeps its keys, so Backspace there deletes nothing
- Circles stay round: the squircle corners leave out `rounded-full`

### 7. The library’s new components

10 November 2026 · Trying

Asked for: the toolbars, shortcuts, fill and screenshot picker moved onto the components `packages/ui` has gained since 6, to stress-test them.

- Both toolbars are a `Toolbar`: one Tab stop each, with the arrow keys along it, through the tool and snapping groups too. `Separator`s replace the dividers. A control clicked with the mouse still hands Space and the arrows back to the canvas
- Shortcuts in tooltips and menus are the library’s `Keyboard`. In a menu it sits at the end of the row
- The fill is a `ColorSwatchPicker`: eight squares to a row, the presets then Another colour. React Aria can’t read oklch, so each preset shows its nearest hex, and the artboard keeps the oklch
- Another colour opens a `ColorArea`, a hue `ColorSlider` and a hex `ColorField` in a `Popover`, in place of the browser’s colour picker. The colour chosen fills its square, ringed as a chosen preset is
- The screenshot’s thumbnail and Choose are each a `Button` in a `FileTrigger`. Double-clicking a device still picks a file, as before
- Still local: a device’s position and size, and the inspector’s sections and notes

### 8. Option-click to the code

10 November 2026 · Trying

Asked for: a way to Option-click something on the page and open where it’s written, to edit it.

- Holding Option outlines what’s under the pointer and names where it’s used, then after ⇧ where its component draws it, such as `<Icon> toolbar.tsx:24   ⇧ <LoupeIcon> icon.tsx:51`
- Option-click opens the first in Nova at that line, and Option-Shift-click the second. The click does nothing else, so a button isn’t pressed
- Option-dragging a device still duplicates it, as from 3px it’s a drag
- Loupe’s components arrive built, so the inside of a `Button` opens from `packages/ui`’s preview, not here
- It’s `scripts/locate.mjs`, a Vite plugin shared with that preview and the favicon tool, and only runs in `pnpm dev`

### 9. The library’s backgrounds and theme

11 November 2026 · Trying

Asked for: the new look and feel of `packages/ui`’s preview, for the backgrounds and the theme.

- The canvas is a card: panel, with `rounded-xl` and the library’s raised shadow, on the ground. The toolbar and the inspector sit on the ground round it, without a panel or dividing lines
- Light and dark are the library’s throughout. The olive and pearl in the dark, the workspace colour, and the rulers’ and overlay’s own colours give way to its ground, panel, bleed and muted, so a dark system now gets its pine, as 6 had it in the light only. The rulers read the tokens as they draw
- An Appearance menu by Export sets light, dark or the system’s for the tool, kept between visits, as the preview’s Appearance does. The Light and Dark beside Zoom still set the devices’ own theme
- Kept: mcknny’s avocado, thulian and tango for the selection, gaps and guides, as they mark the canvas rather than colour the tool. Thulian is in oklch now, the same colour
- Repeats: the theme toggle and the Appearance menu both say light and dark, for the devices and the tool

### 10. The library’s tokens by their Tailwind names

11 November 2026 · Settled

Asked for, in `packages/ui`: each token set once, as Tailwind’s own variable, rather than a Tailwind name pointing at a second one.

- The rulers read `--color-panel` and `--color-muted` rather than `--panel` and `--muted`, as the short names are gone
- The overlay’s labels on thulian and tango are `text-pine-26`, now the palette has utilities, rather than `text-(color:--pine-26)`. The same colour

### 11. The library’s button variants renamed

12 November 2026 · Settled

Asked for, in `packages/ui`: buttons named primary, secondary, accent, outline and ghost.

- The inspector’s white raised button for choosing a screen, tertiary before, is `secondary`. It looks the same
- The toolbar and inspector’s bare buttons, quiet before, are `ghost`. They look the same

### 12. Fills kept in oklch

17 November 2026 · Open

Asked for, in `packages/ui`: oklch preferred over hex, for its wider gamut, so a colour stays accurate.

- Another colour’s field is labelled Colour rather than Hex. It takes any CSS colour and shows it as oklch
- A custom fill is stored as oklch, exactly as typed, even outside sRGB. Picked in the area or the hue, it’s stored as that colour’s oklch
- Its swatch, and the area and hue, still show the nearest sRGB, as React Aria’s colours can’t hold more
- A typed colour that’s a preset’s exactly, such as #fff for White, chooses that preset. One only near a preset, such as its swatch’s hex, chooses Another colour alone, rather than both at once

### 13. Projects and pages

1 December 2026 · Trying

Asked for: pages rather than an infinite canvas, since adding devices was easy but adding frames wasn’t. A portfolio project might have 10–20 images, each a different crop of one long page, so a screenshot should fill its device rather than fit, and a copy should be able to show further down it. Pages in projects in a left sidebar, zoom or fit for checking on different screens, and the rulers kept.

- A sidebar on the left holds projects, each a run of pages: `project-01` with `project-01-01`, `project-01-02` and on. Each page is one artboard, with its own size, fill, theme, devices and guides, and exports as one image named for it
- New project and new page start blank, with the artboard and theme of the page open. Each row’s menu renames, duplicates or deletes, as does double-clicking a name to rename it. Pages drag to reorder, or into another project, and projects drag to reorder
- Renaming a project renames the pages named for it, so `project-01-02` becomes `acme-02`, and leaves the rest
- Undo covers pages too, and goes back to the page a change was on. Opening a page is no step to undo
- A screenshot already covered its screen from the top. Now each device has an offset, in the screen’s points, 0 or less as it scrolls up: scroll over a selected device to move it, as one step to undo, or set it in the inspector, which says what it shows, as 906–1812 of 3000
- The inspector’s arrows step a screen at a time, less the overlap, which is 0 to start
- Next crop, in the floating toolbar, the page’s menu and ⇧⌘D, makes the page again after the one open, with each screenshot a screen further down, as far as its bottom. It does nothing once they’re all there
- The infinite canvas is gone: the artboard fits the view and keeps fitting it, or zooms to 50%, 100% or 200%, where scrolling reaches the rest and stops at its edges. The pan tool, H, holding Space and the middle button go with it, and V as there’s nothing else to choose
- Export does the page, or every page of its project at once, into a folder chosen, or downloaded one by one where the browser can’t choose a folder
- The pages and the page open save in local storage. The single artboard saved before becomes `project-01-01`
- Settles: the select and pan in both toolbars, as only undo and redo are left in both
- Repeats: Next crop in the floating toolbar and the page’s menu, and Fit in the zoom menu with ⇧1

### 14. Light and dark frames with the same corners

1 December 2026 · Trying

Asked for: the light and dark devices’ corners look slightly different when switching between them.

- They were. mcknny’s light phone had a plain rounded rectangle, 78 round, and the dark one a smoothed corner that starts about 125 in, so it reads softer and larger. Their bezels and screens matched
- The light phone now has the dark one’s outline, for its body, tint, wash, rim and its 1px edge, drawn as a 2px stroke under the body so 1px shows outside, as before
- The light desktop had a smoothed tint over a plain 40 round fill. The tint is now plain too, matching its fill and the dark desktop
- These change mcknny’s frames here, not in mcknny, so its own light phone still has the round corner

### 15. Duplicate image

1 December 2026 · Trying

Asked for: Next crop as Duplicate image.

- Duplicate image, in the floating toolbar and ⇧⌘D, always copies the page open to just after it and opens the copy. Each screenshot that can go further moves a screen down, less the overlap, as Next crop did. Without one, at their bottoms or with no screenshots, it’s a plain copy, so it’s never turned off
- Its icon is the duplicate’s, two squares, rather than the arrow down
- The page menu’s Next crop goes, and its Duplicate stays a plain copy
- Settles: 13’s repeat of Next crop in the toolbar and the page’s menu


### 16. Renaming in place

1 December 2026 · Trying

Asked for: renaming a project or page without the layout shifting, as Sketch does it.

- The field takes the name’s place exactly: its padding is taken back by its margin, so the text stays where it was, and the row keeps its height
- It runs to the end of the row, over the row’s new page and more buttons, which hide while it’s open
- It’s white with the accent’s ring, the name selected, without spellchecking. Enter keeps the name, Escape puts it back, as before

### 17. Frames in the inspector

1 December 2026 · Trying

Asked for: the light and dark toggle in the toolbar felt disconnected from what it changes.

- It sets the page’s frames, so it moves to the inspector: a Frames section under the artboard’s size and fill, and under the device’s model when one’s selected. Either changes every device on the page, as before
- The toolbar keeps the tool’s own appearance, the sun or moon by Export, which only colours the editor
- Repeats: the toggle shows in both the artboard’s and the device’s inspector

### 18. Parchment’s mark by the name

1 December 2026 · Trying

Asked for: Parchment’s mark (asked for as Loupe’s) before the tool’s name, as mark / Device.

- The title is now the 16px mark, a muted slash, then Device. The mark is in the text colour, its curl at 24%, as the UI preview draws it
- The paths are copied from `packages/ui/preview/logo.tsx` into `src/ui/logo.tsx`, as Loupe doesn’t publish the mark in a package yet

### 19. Laid out as Paper is

1 December 2026 · Trying

Asked for: two sidebars and a column of tools beside the left one, as Paper has, dropping the top toolbar to clean up the interface.

- The top toolbar goes. The pages’ sidebar now starts with mark / Device and the button that hides it
- A column of tools sits beside the pages: Add device, Duplicate image, then snapping, grid, columns and rulers, then undo and redo. With the pages hidden, their button tops the column
- The inspector starts with the view: zoom, the tool’s appearance, Export, and the button that hides it. With the inspector hidden, that bar floats at the canvas’s top right
- Zoom is one menu, “Fit 24%” with a chevron, as Paper’s, holding zoom in and out, fit, the selection and 50, 100 and 200%. Its − and + buttons go, as ⌘− and ⌘+ still work
- The toolbar floating along the canvas’s bottom goes, as its Add device, Duplicate image, undo and redo are all in the column
- Settles: undo and redo shown twice, at the top and floating

### 20. Shared with Favicon

1 December 2026 · Trying

Asked for: Favicon laid out as Device now is, its top header gone, keeping a compact one on a phone, and what the two copy shared between them.

- `tools/shared`, the workspace package `@parchment/tools-shared`, holds the mark, `ToolTitle` (mark / name) and the appearance menu. Device and Favicon both import them, and each one’s CSS reads its classes with `@source`
- Device’s own `src/ui/logo.tsx` and its appearance menu go, as does Favicon’s `src/appearance.tsx`
- Favicon: mark / Favicon tops the sources, and Reference, the appearance and Export zip top the inspector. Between the tablet and wide sizes, where the inspector sits under the canvas, they sit under the title instead. On a phone, they stay in a sticky header, with a small Export zip so it fits

### 21. Favicon’s canvas and sidebar

1 December 2026 · Trying

Asked for: Favicon’s outputs aligned at their feet, panned as a canvas, viewed as a stack to step through as a gallery, and its sidebar split by a segmented control.

- Each group is one row, every board’s art centred on the same baseline whatever its label, so their sizes compare. The canvas grows to fit and pans both ways, by scrolling or by dragging its ground, rather than each row scrolling on its own. On a phone the rows still wrap
- Row and Stack above the canvas: Stack sets a group’s outputs on top of each other, centred on their feet, the one shown in front and the rest faint behind. The arrows, or ← and → with it focused, step through them, and the one shown is the one chosen, so the inspector follows
- The sources’ sidebar has Artwork and Site under the title. Artwork holds the artwork, Open Graph image and iOS layers, and Site the name, short name, URL, background and theme
- The grid list’s own columns, 8rem shared out, squeezed the boards over each other. They’re dropped, so each column takes its board’s width
- Panning moves from the whole canvas to each group’s row, so the headings stay put. A row scrolls sideways and drags from anywhere on it, its icons included. Boards are chosen on release, so a drag that moves doesn’t also choose one

### 22. Favicon’s squircle and browser tab

1 December 2026 · Trying

Asked for: the iOS mask as a true squircle, and a browser tab to preview the favicon in.

- The iOS mask, on the iOS boards and apple-touch-icon.png, was a 22.37% border radius, with circular corners. It’s now Apple’s continuous corner, as an SVG clip path in a unit square: 180 on 1024, starting 1.52866 radii along each side, from PaintCode’s measure of UIBezierPath. It’s only the preview; the files stay square, as iOS masks them itself
- Browser tab, first on the canvas, shows the 32px favicon at 16, as a 2x screen does, beside the site’s name, in a light and a dark tab in a browser’s own colours

### 23. Favicon’s display menu and Parchment’s mark as its example

1 December 2026 · Trying

Asked for: Row, Stack and Show masks out of the canvas, under a settings cog by the title, with scaled previews and viewing at size, and Loupe’s own mark as the example artwork.

- A cog after mark / Favicon opens Display: View, as Row or Stack, then Show, with Masks, Scaled copies of small icons (the 4× copy beside each of 64px or less) and At actual size (each output at its own size in points, rather than fitted to compare). On a phone it sits in the header
- The canvas loses its Row and Stack control and its Show masks switch, so it starts with the browser tab
- The example artwork is Parchment’s mark, its page and 24% curl, drawn at 24 for large sizes and at 16 for favicon.ico’s smallest, from packages/ui/preview/logo.tsx. The iOS layers are its page and its curl, inset on the 1024 canvas
- The mark is Parchment’s, not Loupe’s: `ParchmentMark`, read out as Parchment, and the example files are parchment-mark.svg, parchment-mark-16.svg, parchment-page.svg and parchment-curl.svg

### 24. A ghost segmented control, and a darker well

1 December 2026 · Trying

Asked for: a segmented control’s track always darker than what it sits on, and one that sits in a toolbar without standing out.

- In `packages/ui`, the dark well is see-through black, 24%, rather than raised’s fill, so it’s darker than the ground, a panel or an overlay it’s on. On the near-black ground it only just shows, which may call for the dark layers lifting a step
- `ToggleButtonGroup` gains `variant="ghost"`: no track, no dividers by default, a chosen one tinted pink as in a raised group, and the hovered one filled as a ghost button is. The tools’ snapping, grid, columns and rulers use it, so the column reads as one set of buttons
- The UI preview has a ghost story, the tools’ column with snapping and grid on, and ghost in its playground’s variants
- A hairline, the tools’ separators’ colour, runs down between the pages and the tools

### 25. The library’s states in its CSS

29 November 2026 · Open

Asked for, in `packages/ui`: each state styled by the data attribute React Aria sets, so a page rendered on a server has every state’s classes.

- The inspector’s button for choosing a screen darkens on hover by its `data-hovered`, rather than a class picked as it’s hovered. It looks the same

### 26. The library’s classes joined rather than merged

30 November 2026 · Open

Asked for, in `packages/ui`: a className added to a component’s own classes rather than merged over them, so a site’s script has no merge in it, and a component restyled by its tokens.

- The fill’s swatches are a picker of seven `columns`, its gap `--color-swatch-picker-gap`, rather than a grid set over the picker’s own row. They look the same
- Another colour’s square sets the button’s padding, text and ring by `--button-padding-x`, `--button-padding-y`, `--button-secondary-text` and `--focus-ring-offset`, and its colour is a `fill` swatch, rather than classes over the button’s and the swatch’s own. It looks the same

### 27. The library’s usage lint run over the tool

1 December 2026 · Open

Asked for: the tool checked against the library as it is now, and what its usage lint finds fixed.

- The overlay’s labels on thulian and tango are `text-on-thulian` and `text-on-tango`, set beside the marks in `styles.css`, as the palette’s steps have no utilities again and `text-pine-26` did nothing. The same colour, in light and dark
- The size label’s white, and a handle’s fill, are `on-avocado`, set the same way. They look the same
- The overlay’s labels are `text-label`, 12px, rather than 11px
- Export says it’s `primary`. It looks the same
- Left as they are, each with a line saying why: the drop hint’s white on the screen’s black, the ring that follows Another colour’s corner, and the position and size field, which is hand-built

### 28. Brought onto the library as it is now

1 December 2026 · Open

Asked for: the tools rolled out with the new icons and a release.

- The work from 13 to 24 sat on the library from before its states moved into its CSS. It’s merged onto the library as it is now, and both tools type check, test and lint clean
- Favicon’s boards keep the tile’s tokens that take away its edge and padding, as a class no longer replaces the tile’s own. They look the same
- Left as they are, each with a line saying why: a page’s name and its field, the chevron that folds a project, the browser tab’s 13px, and the gallery that takes focus for its arrow keys. Export zip says it’s `primary`
- In `packages/ui`, the ghost group’s chosen and hovered fills are written on React Aria’s data attributes, as the rest are, and the drawer reads its pointer from the library’s `useMediaQuery`
