// Grid's panel and its opening button, drawn with Loupe's components. `api` is what client.js lets it read and do.
// The panel has no names beside its controls: each one says what it is, by its options, its icon or its label,
// and what's done less often is in the menu
import { ArrowDown, ArrowLeftAndRight, ArrowLeftArrowRight, ArrowUp, ArrowUpAndDown, ChevronDown, ChevronUp, Cursorarrow, Play, Line3Horizontal, Plus, RectangleSplit3x1, Ruler, Xmark } from '@parchment/icons/react'
import { Button, Dialog, DialogTrigger, Keyboard, ListBoxItem, Menu, MenuItem, MenuSeparator, MenuTrigger, NumberField, Popover, Select, Switch, TextField, ToggleButton, ToggleButtonGroup, Tooltip, TooltipTrigger, focusRing } from '@parchment/ui'
import { useState } from 'react'
import { UNSAFE_PortalProvider } from 'react-aria'
import { createRoot } from 'react-dom/client'
import { blocksOf, modulesOf } from './presets.js'
import { enableShadowDOM } from 'react-stately/private/flags/flags'

// React Aria looks for the element under a press or with focus in the page unless it's told it may be in a shadow root
enableShadowDOM()

const COLUMNS = 'grid-template-columns'
const ROWS = 'grid-template-rows'
const ALIGN = ['stretch', 'flex-start', 'center', 'flex-end', 'baseline']
const JUSTIFY = ['flex-start', 'center', 'flex-end', 'space-between', 'space-around', 'space-evenly']
const SELF = ['stretch', 'start', 'center', 'end']

// The key starts it afresh when the value changes from outside, such as by a drag or an undo
const Text = (props) => <TextInput key={props.value} {...props} />
const ICONS = {
  'arrow-left-and-right': ArrowLeftAndRight,
  'arrow-left-arrow-right': ArrowLeftArrowRight,
  'arrow-up-and-down': ArrowUpAndDown,
  'line-3-horizontal': Line3Horizontal,
  'rectangle-split-3x1': RectangleSplit3x1,
  ruler: Ruler,
}
const glyph = (name) => {
  const Glyph = ICONS[name]
  return <Glyph />
}

// Text that's set when the field is left or Enter is pressed, and marked when CSS won't take it
function TextInput({ label, icon, value, placeholder, isDisabled, title, onCommit }) {
  const [text, setText] = useState(value)
  const [isInvalid, setInvalid] = useState(false)
  const commit = () => text !== value && setInvalid(onCommit(text) === false)
  const field = (
    <TextField
      variant="filled"
      size="small"
      className="min-w-0 flex-1"
      aria-label={label}
      start={glyph(icon)}
      placeholder={placeholder}
      value={text}
      isInvalid={isInvalid}
      isDisabled={isDisabled}
      onChange={setText}
      onBlur={commit}
      onKeyDown={(event) => event.key === 'Enter' && commit()}
    />
  )
  return title ? (
    <div className="flex min-w-0 flex-1" title={title}>
      {field}
    </div>
  ) : (
    field
  )
}

function Segments({ label, options, value, onChange }) {
  return (
    <ToggleButtonGroup aria-label={label} size="small" width="fill" selectionMode="single" disallowEmptySelection selectedKeys={[value]} onSelectionChange={(keys) => onChange([...keys][0])}>
      {options.map(([id, name]) => (
        <ToggleButton key={id} id={id}>
          {name}
        </ToggleButton>
      ))}
    </ToggleButtonGroup>
  )
}

// A choice with no name beside it: its icon says what it sets
function Choice({ label, icon, options, value, onChange }) {
  const items = options.map((id) => ({ id, name: id.replace('flex-', '').replace('-', ' ') }))
  return (
    <Select variant="filled" size="small" className="min-w-0 flex-1" aria-label={label} start={glyph(icon)} items={items} value={value} onChange={(id) => id !== null && onChange(String(id))}>
      {(item) => <ListBoxItem>{item.name}</ListBoxItem>}
    </Select>
  )
}

const Pair = ({ children, title }) => (
  <div className="flex gap-1.5" title={title}>
    {children}
  </div>
)
const FROM_PARENT = 'From the parent grid'
const Toggles = ({ children }) => <div className="flex flex-col gap-2 px-1 pt-1">{children}</div>

function Layout({ api, element }) {
  const style = getComputedStyle(element)
  const lanes = api.written(element, 'display').endsWith('grid-lanes')
  const mode = lanes || /grid(-lanes)?$/.test(style.display) ? 'grid' : style.display.endsWith('flex') ? 'flex' : 'block'
  const isItem = element !== document.body && /grid(-lanes)?$/.test(getComputedStyle(element.parentElement).display)
  const grid = mode === 'grid' && api.geometry(element)
  const fills = element !== document.body && api.holdsText(element)
  // Which way a flex container's items run, as align and justify swap with it
  const across = style.flexDirection.startsWith('row')
  const gap = <Text label="Gap" icon="arrow-left-arrow-right" placeholder="Gap" value={api.gapOf(element)} onCommit={(value) => api.setGap(element, value)} />
  const subgrid = (property) => api.written(element, property).startsWith('subgrid')
  const sizes = (property) => (api.written(element, property) === 'none' ? '' : api.written(element, property))
  // On a touch screen the grips for padding and gaps take the place of the column handles while this is on
  const spacing = api.state.touch && element.children.length > 0

  return (
    <>
      <Segments label="Layout" options={[['block', 'Block'], ['grid', 'Grid'], ['flex', 'Flex']]} value={mode} onChange={(value) => api.setLayout(element, value)} />
      {mode === 'grid' && (
        <>
          {/* A subgrid's tracks are its parent's, so its fields show them and can't be changed */}
          <Pair title={subgrid(COLUMNS) ? FROM_PARENT : undefined}>
            <NumberField
              variant="filled"
              size="small"
              className="w-24 shrink-0"
              start={glyph('rectangle-split-3x1')}
              aria-label="How many columns"
              minValue={1}
              formatOptions={{ maximumFractionDigits: 0 }}
              value={grid.columns.tracks.length}
              isDisabled={subgrid(COLUMNS)}
              onChange={(count) => !Number.isNaN(count) && api.setCount(element, COLUMNS, count)}
            />
            <Text label="Column sizes" icon="ruler" placeholder="Columns" value={sizes(COLUMNS)} isDisabled={subgrid(COLUMNS)} onCommit={(value) => api.setValue(element, COLUMNS, value)} />
          </Pair>
          <Pair>
            {!lanes && (
              <Text label="Row sizes" icon="line-3-horizontal" placeholder="Rows, auto" value={sizes(ROWS)} isDisabled={subgrid(ROWS)} title={subgrid(ROWS) ? FROM_PARENT : undefined} onCommit={(value) => api.setValue(element, ROWS, value)} />
            )}
            {gap}
          </Pair>
        </>
      )}
      {mode === 'flex' && (
        <>
          <Segments label="Direction" options={[['row', 'Row'], ['column', 'Column']]} value={style.flexDirection.split('-')[0]} onChange={(value) => api.assign(element, 'flex-direction', value)} />
          <Pair>
            <Choice label="Align" icon={across ? 'arrow-up-and-down' : 'arrow-left-and-right'} options={ALIGN} value={style.alignItems === 'normal' ? 'stretch' : style.alignItems} onChange={(value) => api.assign(element, 'align-items', value)} />
            <Choice label="Justify" icon={across ? 'arrow-left-and-right' : 'arrow-up-and-down'} options={JUSTIFY} value={style.justifyContent === 'normal' ? 'flex-start' : style.justifyContent} onChange={(value) => api.assign(element, 'justify-content', value)} />
          </Pair>
          <Pair>{gap}</Pair>
        </>
      )}
      {isItem && (
        <Pair>
          <Choice label="Across its columns" icon="arrow-left-and-right" options={SELF} value={SELF.includes(style.justifySelf) ? style.justifySelf : 'stretch'} onChange={(value) => api.assign(element, 'justify-self', value)} />
          <Choice label="Down its rows" icon="arrow-up-and-down" options={SELF} value={SELF.includes(style.alignSelf) ? style.alignSelf : 'stretch'} onChange={(value) => api.assign(element, 'align-self', value)} />
        </Pair>
      )}
      {(fills || spacing || isItem || mode === 'flex' || mode === 'grid') && (
        <Toggles>
          {mode === 'flex' && (
            <Switch isSelected={style.flexWrap === 'wrap'} onChange={(on) => api.assign(element, 'flex-wrap', on ? 'wrap' : 'nowrap')}>
              Wrap
            </Switch>
          )}
          {mode === 'grid' && (
            <Switch isSelected={lanes} onChange={(on) => api.setLanes(element, on)}>
              Masonry
            </Switch>
          )}
          {isItem && (
            <Switch isSelected={api.spansAll(element)} onChange={(on) => api.setSpansAll(element, on)}>
              Span every column
            </Switch>
          )}
          {mode === 'grid' && isItem && (
            <>
              <Switch isSelected={subgrid(COLUMNS)} onChange={(on) => api.setSubgrid(element, COLUMNS, on)}>
                Subgrid columns
              </Switch>
              {!lanes && (
                <Switch isSelected={subgrid(ROWS)} onChange={(on) => api.setSubgrid(element, ROWS, on)}>
                  Subgrid rows
                </Switch>
              )}
            </>
          )}
          {spacing && (
            <Switch isSelected={api.state.spacing} onChange={(on) => api.setSpacing(on)}>
              Padding and gaps
            </Switch>
          )}
          {fills && (
            <Switch isSelected={api.fitted(element)} onChange={(on) => api.setFit(element, on)}>
              Fill width
            </Switch>
          )}
        </Toggles>
      )}
    </>
  )
}

// A preset as its cells, twelve columns wide, as many rows as they fill, or as its modules and blocks
function Thumbnail({ preset }) {
  // A compound grid as one of its grids over the other
  if (preset.compound) {
    return (
      <span className="grid h-10 w-full grid-rows-2 gap-0.5">
        {preset.compound.map((count, index) => (
          <span key={index} className="grid gap-0.5" style={{ gridTemplateColumns: `repeat(${count}, minmax(0, 1fr))` }}>
            {Array.from({ length: count }, (_, at) => (
              <span key={at} className={`rounded-xs ${index ? 'bg-ink/24' : 'bg-ink/14'}`} />
            ))}
          </span>
        ))}
      </span>
    )
  }
  const modules = modulesOf(preset)
  const cells = modules ? blocksOf(preset) : preset.cells.map((cell) => [cell, 1])
  return (
    <span
      className={`grid h-10 grid-flow-row-dense auto-rows-fr gap-0.5 ${modules ? 'mx-auto' : 'w-full'}`}
      style={{ gridTemplateColumns: `repeat(${modules ? modules[0] : 12}, minmax(0, 1fr))`, aspectRatio: modules && `${modules[0]} / ${modules[1]}` }}
    >
      {cells.map(([wide, tall], index) => (
        <span key={index} className="rounded-xs bg-ink/14" style={{ gridColumn: `span ${wide}`, gridRow: `span ${tall}` }} />
      ))}
    </span>
  )
}

// The grids a new section can start from: the site's, Grid's own columns, modules, blocks and compounds, and those saved here, a line
// between each. The selected grid can be saved as one, by the columns its children span
export function PresetGrids({ api, element, onPick }) {
  const { site, builtIn, own } = api.presets()
  const lists = [site, builtIn.filter((preset) => !modulesOf(preset) && !preset.compound), builtIn.filter((preset) => modulesOf(preset) && !preset.blocks), builtIn.filter((preset) => preset.blocks), builtIn.filter((preset) => preset.compound), own]
  const cells = api.presetOf(element)
  const tile = focusRing({ className: 'flex w-full rounded-md p-1.5 hover:bg-bleed/6' })
  return (
    <div className="flex flex-col gap-2 p-2">
      <button
        type="button"
        aria-label="Empty section"
        title={api.state.touch ? 'Empty section' : 'Empty section, S'}
        className={tile}
        onClick={() => {
          api.insert()
          onPick?.()
        }}
      >
        <span className="flex h-10 w-full items-center justify-center rounded-xs border border-dashed border-ink/24 text-muted">
          <Plus />
        </span>
      </button>
      {lists
        .map((presets, group) => [presets, group])
        .filter(([presets]) => presets.length)
        .map(([presets, group]) => (
          <ul key={group} className="grid grid-cols-3 gap-1 border-t border-bleed/8 pt-2">
            {presets.map((preset, at) => (
              <li key={at} className="group relative">
                <button
                  type="button"
                  aria-label={preset.name}
                  title={preset.name}
                  className={tile}
                  onClick={() => {
                    api.insert(preset)
                    onPick?.()
                  }}
                >
                  <Thumbnail preset={preset} />
                </button>
                {group === 5 && (
                  <Button variant="secondary" shape="full" size="small" aria-label={`Forget ${preset.name}`} className="absolute -top-1 -right-1 scale-75 opacity-0 group-focus-within:opacity-100 group-hover:opacity-100 pointer-coarse:opacity-100" onPress={() => api.forgetPreset(at)}>
                    <Xmark />
                  </Button>
                )}
              </li>
            ))}
          </ul>
        ))}
      {cells && (
        <Button variant="ghost" size="small" className="w-full" onPress={() => api.savePreset(cells)}>
          Save the selected grid
        </Button>
      )}
    </div>
  )
}

// A section goes in the page's main, where the window is, empty or from a preset grid. S puts in an empty one
function Presets({ api, element }) {
  return (
    <DialogTrigger>
      <TooltipTrigger>
        <Button variant="secondary" size="small" aria-label="Insert a section">
          <Plus />
        </Button>
        <Tooltip>Insert a section</Tooltip>
      </TooltipTrigger>
      <Popover placement="top start" className="w-60">
        <Dialog aria-label="Insert a section" className="p-0">
          {({ close }) => <PresetGrids api={api} element={element} onPick={close} />}
        </Dialog>
      </Popover>
    </DialogTrigger>
  )
}

export function Panel({ api }) {
  const { selected, touch, several, paused, from, copied, collapsed } = api.state
  const primary = selected.at(-1)
  const command = api.isMac ? '⌘' : 'Ctrl '
  const count = api.count()
  const message = api.message()
  const path = []
  for (let node = primary?.parentElement; node && node !== document.documentElement; node = node.parentElement) path.unshift(node)
  // Only the breakpoints the window has reached, as a change from a wider one wouldn't show
  const froms = Object.entries(api.breakpoints())
    .filter(([, width]) => width <= innerWidth)
    .map(([id, width]) => ({ id, name: id === 'base' ? 'Every width' : `From ${id}, ${width}px` }))
  const isPlaced = primary && primary !== document.body && api.geometry(primary.parentElement)
  // What's done by a shortcut, or seldom, so it needn't be in view. The keys aren't shown where there's no keyboard
  const key = (keys) => (touch ? null : <Keyboard>{keys}</Keyboard>)
  return (
    // Every size of type at 12px, a step under a control's 13px, or 16px on a touch screen, as the panel is dense. iOS
    // zooms into a field under 16px when it's tapped. Collapsed, it's a toolbar as wide as what's in it
    <div className={`relative flex max-h-full flex-col [--text-body:var(--text-label)] [--text-control:var(--text-label)] ${collapsed ? 'w-max max-w-72' : 'w-72'} rounded-xl bg-overlay text-control text-ink shadow-overlay [--bleed:var(--overlay-bleed)]`}>
      <header className="flex cursor-grab touch-none items-center gap-1 p-2 active:cursor-grabbing">
        {/* The parent gives way before the selected element's own name, and each is cut short rather than overlap. On a
            phone the arrow beside them takes the parent's place */}
        <div className="flex min-w-0 flex-1 items-center overflow-hidden pl-1">
          {!primary && <span className="px-1 font-medium">Grid</span>}
          {!touch && path.slice(-1).map((node, index) => (
            <span key={index} className="flex min-w-0 shrink-[4] items-center text-muted">
              <Button variant="ghost" size="small" className="min-w-0 shrink! overflow-hidden [--button-ghost-text:var(--color-muted)] [&>span]:min-w-0 [&>span]:max-w-full" onPress={() => api.select([node])}>
                <span className="truncate">{api.label(node)}</span>
              </Button>
              ›
            </span>
          ))}
          {primary && <span className="min-w-0 truncate px-2 font-medium">{api.label(primary)}</span>}
        </div>
        {/* Pressed, the page works as it does without Grid, so its menus open and close, and pressed again Grid
            picks up where it was */}
        <TooltipTrigger>
          <Button variant="ghost" size="small" aria-label={paused ? 'Back to composing' : 'Use the page'} onPress={() => api.setPaused(!paused)}>
            {paused ? <Play /> : <Cursorarrow />}
          </Button>
          <Tooltip>{paused ? 'Back to composing' : 'Use the page'}</Tooltip>
        </TooltipTrigger>
        {primary && (
          <>
            <TooltipTrigger>
              <Button variant="ghost" size="small" aria-label="Select its parent" isDisabled={!api.parentOf(primary)} onPress={() => api.select([api.parentOf(primary)])}>
                <ArrowUp />
              </Button>
              <Tooltip>Parent {key('↑')}</Tooltip>
            </TooltipTrigger>
            <TooltipTrigger>
              <Button variant="ghost" size="small" aria-label="Select its first child" isDisabled={!api.childOf(primary)} onPress={() => api.select([api.childOf(primary)])}>
                <ArrowDown />
              </Button>
              <Tooltip>First child {key('↓')}</Tooltip>
            </TooltipTrigger>
          </>
        )}
        <TooltipTrigger>
          <Button variant="ghost" size="small" aria-label={collapsed ? 'Expand' : 'Collapse'} onPress={() => api.setCollapsed(!collapsed)}>
            {collapsed ? <ChevronDown /> : <ChevronUp />}
          </Button>
          <Tooltip>{collapsed ? 'Expand' : 'Collapse'}</Tooltip>
        </TooltipTrigger>
        <MenuTrigger>
          <Button variant="ghost" size="small">
            Grid
          </Button>
          <Menu>
            <MenuItem onAction={() => api.insert()}>Insert a section {key('S')}</MenuItem>
            <MenuSeparator />
            <MenuItem onAction={api.group}>Group {key('G')}</MenuItem>
            <MenuItem onAction={api.ungroup}>Ungroup {key('⇧G')}</MenuItem>
            <MenuItem onAction={api.explode}>Explode {key('E')}</MenuItem>
            <MenuItem onAction={api.duplicate}>Duplicate {key('D')}</MenuItem>
            {isPlaced && !api.spansAll(primary) && <MenuItem onAction={() => api.setSpansAll(primary, true)}>Span every column {key('F')}</MenuItem>}
            {isPlaced && <MenuItem onAction={() => api.clearPlace(primary)}>Let the grid place it</MenuItem>}
            {touch && <MenuItem onAction={api.draw}>Draw a box</MenuItem>}
            {touch && <MenuItem onAction={() => api.setSeveral(!several)}>{several ? 'Select one at a time' : 'Select several'}</MenuItem>}
            <MenuSeparator />
            <MenuItem onAction={api.undo}>Undo {key(`${command}Z`)}</MenuItem>
            <MenuItem onAction={api.redo}>Redo {key(`⇧${command}Z`)}</MenuItem>
            <MenuItem onAction={api.reset}>Reset every change</MenuItem>
            <MenuSeparator />
            <MenuItem variant="danger" onAction={api.remove}>
              Delete {key('⌫')}
            </MenuItem>
          </Menu>
        </MenuTrigger>
        <TooltipTrigger>
          <Button variant="ghost" size="small" aria-label="Close" onPress={() => api.toggle(false)}>
            <Xmark />
          </Button>
          <Tooltip>Close</Tooltip>
        </TooltipTrigger>
      </header>
      {!collapsed && (
        <>
          <div className="flex min-h-0 flex-col gap-3 overflow-y-auto px-3 pb-3">
            {!primary && <p className="text-body text-muted">{touch ? 'Tap an element to select it.' : `Click an element to select it, ${command.trim()}-click to add more, or shift-drag around several.`}</p>}
            {selected.length > 1 && <p className="text-body text-muted">{`${selected.length} selected. ${touch ? 'Group them from the menu.' : 'G groups them.'}`}</p>}
            {selected.length === 1 && <Layout api={api} element={primary} />}
          </div>
          {/* Nothing in the foot changes size: the button has a set width, whatever it says, so the select keeps its own. The
              select's words say what it is, so it has no icon. Narrower than the first breakpoint, as on a phone, there's
              only every width to choose, so the button has the foot to itself */}
          <footer className="flex shrink-0 items-center gap-1 border-t border-bleed/8 p-2">
            <Presets api={api} element={primary} />
            {froms.length > 1 && (
              <Select variant="filled" size="small" className="min-w-0 flex-1" aria-label="The width changes apply from" items={froms} value={froms.some(({ id }) => id === from) ? from : 'base'} onChange={(id) => id !== null && api.setFrom(String(id))}>
                {(item) => <ListBoxItem>{item.name}</ListBoxItem>}
              </Select>
            )}
            <Button variant={count ? 'primary' : 'secondary'} size="small" className={`${froms.length > 1 ? 'w-31 shrink-0' : 'flex-1'} whitespace-nowrap tabular-nums`} onPress={api.copy}>
              {copied ? 'Copied' : count ? `Copy ${count} ${count === 1 ? 'change' : 'changes'}` : 'Copy changes'}
            </Button>
          </footer>
        </>
      )}
      {/* A message floats beside the panel, so it pushes nothing */}
      {message && <output className={`absolute right-0 rounded-lg bg-inverse px-3 py-1.5 text-label text-paper shadow-floating ${api.messageAbove() ? 'bottom-full mb-2' : 'top-full mt-2'}`}>{message}</output>}
    </div>
  )
}

/** Draws the panel into `panel` and the opening button into `opener`. What it floats, such as a menu, goes in `floats` */
export function createPanel({ panel, opener, floats }) {
  const roots = [createRoot(panel), createRoot(opener)]
  return (api) => {
    roots[0].render(
      <UNSAFE_PortalProvider getContainer={() => floats}>
        <Panel api={api} />
      </UNSAFE_PortalProvider>,
    )
    roots[1].render(
      <Button variant="secondary" shape="full" onPress={() => api.toggle(true)}>
        Grid
      </Button>,
    )
  }
}
