# Icons to draw

Icons that loupe needs and the solid set doesn't have yet. Most turned up building the leads screen (`#/screens/leads` in the ui preview) with nothing but loupe. Names follow the set's SF Symbols style. Where the line set already has one, it's a head start on the shape.

## Drawn by hand in loupe/ui

These are SVGs inside the components, standing in for icons. Once each is in the set, the component can use it and drop its own.

| Icon | Where it's drawn now | In the line set |
|---|---|---|
| `ellipsis` | `glyphs.tsx` `Ellipsis`, for a table row's menu and folded breadcrumbs, and again in the preview's phone bar | No, but the solid set has it now |
| `calendar` | `glyphs.tsx` `CalendarGlyph`, on the date pickers | Yes |
| `doc` | `FileList.tsx` `Document`, for a file with no thumbnail | No, but the solid set has it now |
| `info-circle` | `glyphs.tsx` `InfoGlyph`, for an alert’s info and neutral tones | No, but the solid set has it now |
| `checkmark-circle` | `glyphs.tsx` `SuccessGlyph`, for an alert’s success tone | No, but the solid set has it now |
| `exclamationmark-triangle` | `glyphs.tsx` `WarningGlyph`, for an alert’s warning tone | No, but the solid set has it now |
| `exclamationmark-circle` | `glyphs.tsx` `DangerGlyph`, for an alert’s danger tone | No, but the solid set has it now |

`glyphs.tsx` also draws a checkmark, minus, plus, xmark, chevrons and a magnifying glass, which the solid set does have. The glyphs are 1.5px strokes, so they sit closer to the line set. Worth deciding which set the components draw from before swapping any of them over.

## Missing on the leads screen

| Icon | For | Stands in now |
|---|---|---|
| `line-3-horizontal` | The menu button on phones | The solid set has it now. Until it's swapped in, `line-2-horizontal` from the line set |
| `line-3-horizontal-decrease` | Filters | The solid set has it now. Until it's swapped in, `list-bullet-rectangle-portrait` |
| `slider-horizontal-3` | Display options for a table | The solid set has it now. Until it's swapped in, `square-grid-3x3` |
| `bell` | Notifications | The solid set has it now. Until it's swapped in, dropped from the screen |
| `tray` | Inbox | The solid set has it now. Until it's swapped in, `envelope` |
| `checklist` | Tasks | The solid set has it now. Until it's swapped in, `checkmark-square` |
| `phone` | Calls, and logging a call | The solid set has it now. Nothing yet on the screen |
| `person-2` | Partners, contacts, a team | The solid set has it now. Until it's swapped in, `building` and `person` |
| `chart-bar` | Reporting | The solid set has it now. Until it's swapped in, dropped from the screen |
| `clock` | Recent | The solid set has it now. Until it's swapped in, dropped from the screen |
| `gearshape` | Settings | The solid set has it now. Nothing yet on the screen |
| `trash` | Delete, in a row's menu | The solid set has it now. Nothing yet on the screen |
| `arrow-up-arrow-down` | Sort | The solid set has it. Until it's swapped in, a chevron |

## For iamsteve.me

The site is moving to the solid set at 16px. These were drawn for it, from the line set where it had them:

| Site | Solid |
|---|---|
| `code` | `terminal` |
| `css` | `curlybraces` |
| `views` | `chart-bar` |
| `publication` | `newspaper` |
| `website` | `macwindow` |
| `foundry` | `character-textbox`, new to the set |
| `calendar`, `folder`, `bolt`, `bookmark`, `bee` | Same names |
| `puzzle`, `bulb` | `puzzlepiece`, `lightbulb` |
| `square-info` | `info-square` |
| `clock-reverse` | `clock-arrow-circlepath` |
| `book` | `book-closed` |
| `external` | `arrow-up-right-square`, the square family's arrow turned to the corner, new to the solid set's Arrows artboard |

`collections` is two books, and `books-vertical` has three. `navigation` is two lines, and `line-3-horizontal` has three. Both are close enough to swap in, unless the site wants the exact shape.

Every other line icon has a solid now too, so the site can swap any of them. `category`, `design`, `blog` and `font-outline` are gone from both sets, as they drew the same thing as `folder`, `pencil-tip` (the pen tool) and `font`. Their old names are search terms on those icons now. `shapes` is finished too, from the draft in Sketch, so the line set has no gaps left. Other bee options sit on the Bee options artboard, for a later pass: `p1` and `r2` came closest to the shipped one.

The site's categories had four gaps, which are drawn now:

| Category | Solid |
|---|---|
| JavaScript | `js-square`, with the letters set in Elza Semibold, corners eased |
| Animation | `point-bottomleft-forward-to-point-topright-scurvepath`, an easing curve |
| Prototyping | `cursorarrow-rays` |
| Code | `chevron-left-forwardslash-chevron-right`, which leaves `terminal` for Terminal |

`star-square` is the only icon in the site's sprites without a solid. The site doesn't use it, and its slot in Sketch is empty.

## For mcknny

mcknny draws some icons from Lucide. These were the ones with no solid to swap to, and all are drawn now:

| Lucide | Solid |
|---|---|
| `ChartLine` | `chart-line-uptrend-xyaxis` |
| `Cloud`, `Wifi`, `Globe` | `cloud`, `wifi`, `globe` |
| `Fingerprint` | `touchid` |
| `BrushCleaning` | `paintbrush` |
| `Luggage` | `suitcase-rolling` |
| `Megaphone` | `megaphone` |
| `Blend` | `circle-on-circle` |
| `Binoculars` | `binoculars` |
| `SquareDashedText` | `text-viewfinder` |
| `CodeXml` | `chevron-left-forwardslash-chevron-right` |

The site is on them now, from 0.12.0, and no longer uses Lucide.

### Drawn for general use

mcknny used to map these from Lucide. Nothing uses them today, so they're first drafts for general use, still to be reviewed:

| Lucide | Solid, by its SF Symbols name | For |
|---|---|---|
| `Eye` | `eye` | View, show, preview |
| `Heart` | `heart` | Like, favourite |
| `Shield` | `shield`, a framed kite shield with tinted panes, and `shield-fill`, the solid one with the cross cut out | Security, privacy |
| `Sparkles` | `sparkles` | AI, new, generate |
| `Wrench` | `wrench` | Tools, fix, settings |
| `Target` | `target` | Goal, aim, focus |
| `Rocket` | `rocket` | Launch, ship |
| `Laptop` | `laptopcomputer` | Device, beside `desktopcomputer` |
| `Microscope` | `microscope` | Research, inspect |
| `MoonStar` | `moon-stars` | Night, beside `moon` |
| `PencilRuler` | `pencil-and-ruler` | Design tools, drafting |

## For Write

Write, iamsteve.me’s app for notes (`write/` in the site’s repo), takes its editing bar and header from Apple’s Notes. These are the icons it needed that the solid set didn’t have. All seven are drawn now, as first drafts on the Text artboard, still to be reviewed. The letters are set in Elza with their corners eased by about 0.3, and only `bold` is heavy (Elza Bold), so it reads as bold beside the rest, as in SF Symbols. `textformat` is Elza Narrow Medium, with its A at the full 12 and a smaller a tucked behind it. `italic` is built on the pixel grid, with 1.5 slab serifs and a 1.75 stem leaning 1.5:

| Icon | For | Stands in now |
|---|---|---|
| `list-bullet` | The list button in the formatting bar | The solid set has it now. Until it's swapped in, drawn by hand in Write’s `list-icon.ts` |
| `square-and-pencil` | New note, as in Notes’ bottom corner | The solid set has it now. Until it's swapped in, a text button |
| `keyboard-chevron-compact-down` | Hiding the keyboard on a phone | The solid set has it now. Until it's swapped in, `chevron-down` |
| `bold` | Bold in the formatting bar | The solid set has it now. Until it's swapped in, a bold “B” set in text |
| `italic` | Italic in the formatting bar | The solid set has it now. Until it's swapped in, an italic “I” set in text |
| `textformat` | The “Aa” button that opens text styles, as Notes has | The solid set has it now. Nothing yet in Write, where a heading button cycles through levels, showing “H” |
| `quote-opening` | Block quote in the formatting bar | The solid set has it now. Until it's swapped in, a curly quote set in text |

Three more were drawn with them, for a heading button and a single-letter text styles button: `h` and `character` (the A) in eased Elza Medium, and `number`, a # from the set's 1.5 bars, 10.5 across so it can stand the full 12 tall. `character-cursor-ibeam` has a smaller Elza Medium A (9.5 tall) so the cursor stands above and below it. `js-square` is set in Elza Semibold to match, from Elza Round.

It also uses `chevron-left`, `ellipsis`, `square-and-arrow-up`, `link`, `plus`, `chevron-down`, `chevron-left-forwardslash-chevron-right` and `checklist`, which the solid set has.

## Chat bubbles

`bubble-left` has a fuller tail on a squircle body, and `message` and `ellipsis-message` have the same tail on their round bodies. `bubble-right` is its mirror. `bubble-message` and `bubble-ellipsis-message` are the squircle versions of `message` and `ellipsis-message`, so there's a choice of body. `bubble-message` is the same drawing as `bubble-left`, kept as a second name on purpose. The line set's `bubble-left` still has the old tail. Still to draw: 24px and line versions.

## File types

Eight file icons at solid 16, for FileList, menus and the composer's context: `doc-text`, `doc-code`, `doc-table`, `doc-image`, `doc-pdf`, `doc-audio`, `doc-video` and `doc-archive`. Seven start from `note-text` with its curl moved to the top right, and `doc-archive` is a plain page with the zipper cut down the middle. They sit on the File icons artboard, with the two zippers that weren't chosen. Still to draw: 24px and line versions.

## Weather

A first set of 16 sits on the Weather artboard: `cloud-sun`, `cloud-moon`, `cloud-rain`, `cloud-heavyrain`, `cloud-bolt`, `cloud-snow`, `cloud-hail`, `cloud-fog`, `wind`, `tornado`, `snowflake`, `drop`, `umbrella`, `thermometer-medium`, `sunrise` and `sunset`. `cloud-snow` and `cloud-hail` are close at 16px, so one of them needs a different idea.

## Options kept in Sketch

Drawings that weren't chosen stay on their own artboards, for later: Bee options, Car options (nine car concepts, none shipped yet), Globe options (the outline globe, the cut-out globe shipped in 0.17.0, and draft A with an unbroken rim; drafts B and C became `globe` and `globe-alt`) and Shield options (the plain shield from before the kite shield, plus a peaked kite and one with the cross cut out) and Envelope options (the closed envelope as shipped and taller, each with its divide as drawn and as a 0.75 line, and the open envelope with a 0.75 and a 1.25 divide).

## Missing for Compose

Compose’s panel (`packages/compose/src/panel.jsx`) has no names beside its controls, so the icon at the start of each field and select is its name. These are the ones it wants and what stands in for each until it’s drawn. Names are SF Symbols’ where it has one, and worth checking against it before drawing. All at 16px, solid.

| Icon | For | Stands in now |
|---|---|---|
| `rectangle-split-1x2` | Row sizes, and a column of flex items | `line-3-horizontal`, which reads as a menu |
| `arrow-left-and-line-vertical-and-arrow-right`, or one drawn for it | The gap between tracks or items | `arrow-left-arrow-right`, which reads as swap |
| `align-horizontal-left`, `-center`, `-right` | Where an item sits across its cell | `arrow-left-and-right`, for all of them |
| `align-vertical-top`, `-center`, `-bottom` | Where an item sits down its cell | `arrow-up-and-down`, for all of them |
| `distribute-horizontal-center`, `distribute-vertical-center` | Justify, in a flex container | `arrow-left-and-right` or `arrow-up-and-down`, the same as an item’s own, so a flex container that sits in a grid shows two rows of the same arrows |
| One for align, in a flex container | Where items sit across the way they run | The other arrow, with the same clash |
| `iphone`, `ipad` | A breakpoint, beside `display` and `desktopcomputer` | `display`, at every width |
| `textformat-size` | Type that fills its width | Nothing: it’s a Switch with its words |

These the set has, and the panel uses as they are: `rectangle-split-3x1` for how many columns, `ruler` for their sizes, `display` for the breakpoint, `ellipsis` and `xmark`.

A row of tools, as one of the panel’s prototypes had (`packages/compose/prototype`), would also want these:

| Icon | For | Stands in now |
|---|---|---|
| `rectangle-3-group` | Group | `square-dashed-and-cursorarrow` in the prototype, which reads as select |
| `square-dashed` | Ungroup, and a group’s outline | `rectangle-split-3x1` in the prototype, which reads as columns |
| `rectangle-grid-1x2` | Block, a stack | Nothing. `square-grid-2x2` covers Grid, and `autolayout-h` and `autolayout-v` flex |

## To redraw

### From Steve's review, 28 Nov

Still open, for Steve to come back to. Options for each are drafted:

| Icon | What to look at |
|---|---|
| `rocket` | Redrawn upright and turned 45° as a group, with the fins flush on a square base and a crisper flame. Steve may still iterate on the shape |
| `shadow` | Subtle lines or dithering, and maybe a transparent fill. Kept as it is for now |
| `touchid` | One or two more ridges, less geometric, closer to a real fingertip. Kept as it is for now |

Done from the same review:

- `paintpalette` has its four holes on an arc.
- `js-square` is set at weight 600 (in Elza since 1 Dec, from Elza Round).
- `shapes` is three larger shapes.
- Roundness goes by size (0.5 on narrow bars, 1 on full shapes), which took `diamond` from 1.75 to 1 and `chart-bar` from 1 to 0.5.
- `person-2` is drawn from `person` twice at 0.9, so both ears match. The back one is raised and at 60%, and the pair fills the box.
- `checklist` uses the 1px mini checkmark, and four checkmark blocks sit on the Building blocks artboard.

### Inner shapes, from the building blocks

Hands, prompts, bars and other shapes inside an icon should start from the Building blocks artboard: 1.5px bars with 0.5 corners, and angles with a 0.5 outer corner and a sharp inner one, rather than fully rounded ends. `clock`, `clock-arrow-circlepath`, `terminal`, `info-square`, `curlybraces` and the four status icons (`checkmark-circle`, `exclamationmark-circle`, `exclamationmark-triangle`, `info-circle`) are drawn that way now. Many older icons still round their ends fully, so the rest of the set needs a pass.

### Chevrons, centred by one rule

Line 16's left and right chevrons sit 1px towards their point, so they look centred. Line 24, solid 16, and every up and down chevron sit on the geometric centre instead.

- Pick one rule and draw every chevron to it in Sketch. A triangle's centroid moves a 16px chevron 1px. A circle around it moves it 2px, as the open side is the circle's diameter. Either way, it should pass the squint test.
- Use the same rule at both sizes and in both styles, with left and right as exact mirrors, and up and down as well.
- Judge up and down beside text, in a row, as they often sit beside a label and need to line up with its baseline.
