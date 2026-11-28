---
name: preview-cards
description: Decide what a card's image area shows on a component index, such as Loupe's preview or a site's /components page. It can be the component live, a simple drawing, or an outline. Use when adding or reviewing a card for a component, foundation, page part or block: an example in preview/blocks/examples.tsx, a drawing such as mcknny's StoryArt, or the media of a docs card. Triggers on card preview, live preview, thumbnail, card media, image area, story card, component index, overview grid, iframe preview, swatches, drawing, art.
---

# Preview cards

A card's image area hints at what its page holds, so a reader knows it at a glance and opens the page for the rest.
It's never the page shrunk. Draw ideas and page-sized parts as simply as they'll still read. Keep small components
live, as a button costs little and is its own best picture.

The names here are Loupe's. A site with its own tokens and components uses its equivalent of each: its accent, its
panel shadow, its overlay surface, and a CSS scale for `Shrink`.

## Live or drawn

Walk this for every card, and take the first branch that fits:

```
What does the card stand for?
 ├── An idea more than a component: colour, type, shadow, motion, space, corners, icons, tokens, variables, data
 │   attributes → draw it, as one emblem
 ├── A part of a page: header, navigation, footer, dock, drawer, sidebar, contents, chat panel, prose, gallery
 │   → draw a small page with that part in the accent
 ├── Something large or heavy to load: a device, a map, a chart, an editor, a video, a browser window → its own
 │   SVG scaled down where it has one, such as a device's frame, or else its outline
 ├── A piece that can't render outside its page, or that only a script fills in: a chat's streamed answer, a
 │   thinking state, text that rewrites itself → draw it
 ├── An overlay of words and controls: dialog, menu, popover, tooltip, toast → live, open in place on its own
 │   surface. One that holds an image or a page is drawn: what it holds, with a small surface over its corner
 ├── A component that reads at 0.6 of its size or more → live, in one state. This includes a table or list cut to
 │   two or three rows, and text cut to two or three lines, such as code, a quote or an alert
 └── Anything else → draw it, never only the card's name, as the title under it already says that
```

A live card is one instance of its component, rendered in the page itself inside the card's area: an action button's
card shows an action button. Never a frame of its story or its page, as that loads a whole document to show one
control. mcknny's /components first framed each of its 78 stories, and scrolling the index ran 95 documents and
13.5s of main-thread work on a desktop. A phone at a quarter of the speed was busy for 43s. With one instance per
live card and the rest drawn, that's 0.9s and 7.2s.

## Drawing simply

- **A few of the most-used values, never the set.** Colour is three swatches of the colours the brand uses most,
  such as Loupe's ground, ink and primary: linen, pine and marigold. Never the palette with its steps and values.
- **One specimen, not one of each.** Type is a single "Aa" in the typeface most of the brand's words are set in, such
  as Loupe's Elza Round or mcknny's Livory. Never every face, size and weight. A token is its own name, such as
  `--field-top`, in the mono face at `text-title`, on a `bg-bleed/8` chip (`rounded-lg px-3 py-2`).
- **An emblem is four marks at most**, of one kind: three tiles for shadows, each at its own level, one curve for
  motion, or four of the most-used icons in a row. Past four the eye starts counting, and the card turns into an
  inventory. Each mark is at least 32px (`size-8`), so it reads at a glance.
- **The real thing, where it's already a light SVG.** A device's own frame, a logo or an icon is scaled down as it is,
  with nothing on its screen, rather than redrawn. It costs nothing and stays exact. The 0.6 floor is for live
  components with text, not for an SVG.
- **No words.** No names, labels, captions or eyebrows in the area. The card's title sits right under it, and words at
  this size are too small to read. The only text is a specimen that is the subject: "Aa", a token's name, or a key
  such as ⌘K for Keyboard.
- **Roles, not new colours.** Stand-in text and blocks are `bg-bleed/12` bars, `rounded-full` and 4–6px tall.
  Surfaces are `bg-raised shadow-panel`. Drawn from roles, a drawing suits light and dark without a second version,
  but check both.
- **The accent marks what the card is about, and nothing else.** That's one bar or a group of them, such as the
  text of a prose card. A part whose point is marking one item, such as contents marking the current heading, puts
  the accent on that item alone. An emblem's marks are ink or `bg-bleed/12`, with the accent on one mark at most,
  such as motion's curve. An outline's or a drawn overlay's naming detail takes it: a map's route, a browser
  window's field, the image under an image popover. Swatches are the subject, so a colour card has no accent.
- **Centred, and never wider than 240px** (`w-60`), the width of the widest live examples. A drawing that is a
  surface of its own, such as a small page, takes three quarters of the area's width, so the area shows round it.
- **A page part is a small page:** a 4:3 surface (`aspect-[4/3] w-3/4 max-w-60 rounded-lg p-3`), with a header row
  of one short bar and four shorter ones, five or six text bars of varying width, and a footer row of three. The part
  the card is about is drawn in its place, with the accent as the rule above sets it: the header row for a header, a
  panel down the end edge for a drawer, a pill along the bottom for a dock, and a column of four bars beside the text
  for contents, with the current one in the accent. Everything else stays `bg-bleed/12`. Two parts in the same place
  differ by what's in them: a chat panel is a `bg-raised` surface down the end edge holding a message bubble and a
  composer pill, which take the accent, while a drawer's surface holds only bars.
- **A large thing with no SVG of its own is its outline**, with one detail that names it and nothing more: a dotted
  route through three stops for a map, or a tinted field for a browser window.

## Live, kept small

- **One instance of the component, in a plain centred box.** Render it as a page would, with its props set. Never
  its story, its docs page, or a frame of either.
- **One state**, the one you'd see most, and its default tone where it has tones, such as a primary Button with an
  icon saying "New project". Never a row of every variant, as the page shows those.
- **Two or three of anything:** two checkboxes, two tabs, three tags, two rows of a table. A toolbar keeps the four
  tools it needs. Two is enough to show it repeats, and ten makes each one too small to read.
- **Real, short words** a product would use, such as "Send me updates" or "Fern & Co". Never lorem ipsum or "Item 1".
- **At its own size.** When it's taller than the area, scale it down (`Shrink` in examples.tsx, or CSS `zoom` on a
  box as wide as the area divided by the scale, such as 400px at 0.6 for a 240px area), never below 0.6.
  There its 13px text is already under 8px, and any smaller it stops reading as itself, so draw it instead.
- **Inert.** The area is a picture, so it's `inert`, as a second set of live controls on a card would only confuse.
  Overlays only open from a trigger, so draw them open in place with the library's own surfaces: `popover()`, the
  tooltip's and the toast's.

```tsx
// Correct: the three colours the brand uses most, as roles, so they follow the theme
Colour: () => (
	<div className="flex gap-2">
		{['bg-ground', 'bg-ink', 'bg-primary'].map((role) => (
			<span key={role} className={`size-10 rounded-full inset-ring inset-ring-bleed/8 ${role}`} />
		))}
	</div>
),

// Incorrect: the palette's own story, every step with its value, scaled to fit
Colour: () => (
	<Shrink by={0.3}>
		<ColourStory />
	</Shrink>
),
```

## Worked example

mcknny's /components first showed every card as a frame of its story. Colours showed the whole palette, with every
olive step and its values, and Typography showed each family in a sentence. Both were too small to read, and they
cost the most. The first drawings still kept too much: eight swatches, and an "Aa" for each of three faces. They
became three circles of the colours the site uses most (ink, avocado and harp) and one "Aa" in its serif. The
devices are their own SVG frames, scaled down. The header, drawers, dock, footer and chat panel are small pages with
the part in avocado, the site's accent.

Then the frames went. Each live card is one instance with short, real words: ActionButton says "Ask", ArrowLink says
"View work", and Breadcrumbs reads Home / Work / TalkTalk. CompanyCard is taller than the area, so it sits at 0.6.
The chat's question, answer and thinking state, which only its script builds, are drawn.

## Check a card

- You can name it from the area alone, at a glance. If you can't, fix the drawing, not the title.
- Nothing in it is a story scaled down, and no live component is scaled below 0.6.
- A drawing has no words beyond its specimen, and an emblem has no more than four marks.
- A live card is one instance of its component in the page, never a frame of its story.
- It reads in light and dark.
