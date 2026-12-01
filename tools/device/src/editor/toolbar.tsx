import { Button, Header, Keyboard, Menu, MenuItem, MenuSection, MenuSeparator, MenuTrigger, Separator, ToggleButton, ToggleButtonGroup, Toolbar as Bar, type TooltipProps } from '@parchment/ui'
import { useState } from 'react'
import { AppearanceMenu, ToolTitle } from '@parchment/tools-shared'
import { cx, WithTooltip } from '../ui/controls'
import { Icon } from '../ui/icon'
import * as actions from './actions'
import { redo, undo, useStore } from './store'

type Placement = TooltipProps['placement']

function UndoRedo() {
  const placement: Placement = 'end'
  const canUndo = useStore((state) => state.past.length > 0)
  const canRedo = useStore((state) => state.future.length > 0)
  return (
    <>
      <WithTooltip tooltip="Undo" shortcut="⌘Z" placement={placement}>
        <Button variant="ghost" shape="full" aria-label="Undo" isDisabled={!canUndo} onPress={undo}>
          <Icon name="arrow-uturn-left" />
        </Button>
      </WithTooltip>
      <WithTooltip tooltip="Redo" shortcut="⇧⌘Z" placement={placement}>
        <Button variant="ghost" shape="full" aria-label="Redo" isDisabled={!canRedo} onPress={redo}>
          <Icon name="arrow-uturn-right" />
        </Button>
      </WithTooltip>
    </>
  )
}

/** Snapping, and the grid, columns and rulers that help place devices */
function Placing() {
  const settings = useStore((state) => state.settings)
  const on = [settings.snap && 'snap', settings.grid.visible && 'grid', settings.columns.visible && 'columns', settings.rulers && 'rulers'].filter((key) => key !== false)

  return (
    <ToggleButtonGroup
      aria-label="Snapping and guides"
      variant="ghost"
      orientation="vertical"
      selectionMode="multiple"
      selectedKeys={on}
      onSelectionChange={(keys) => {
        if (keys.has('snap') !== settings.snap) actions.toggle('snap')
        if (keys.has('grid') !== settings.grid.visible) actions.setGrid({ visible: keys.has('grid') })
        if (keys.has('columns') !== settings.columns.visible) actions.setColumns({ visible: keys.has('columns') })
        if (keys.has('rulers') !== settings.rulers) actions.toggle('rulers')
      }}
    >
      <WithTooltip tooltip="Snapping" shortcut="hold ⌘ to place freely" placement="end">
        <ToggleButton id="snap" aria-label="Snapping">
          <Icon name="magnet" />
        </ToggleButton>
      </WithTooltip>
      <WithTooltip tooltip="Grid" shortcut="⌘’" placement="end">
        <ToggleButton id="grid" aria-label="Grid">
          <Icon name="square-grid-3x3" />
        </ToggleButton>
      </WithTooltip>
      <WithTooltip tooltip="Columns" shortcut="⇧G" placement="end">
        <ToggleButton id="columns" aria-label="Columns">
          <Icon name="rectangle-split-3x1" />
        </ToggleButton>
      </WithTooltip>
      <WithTooltip tooltip="Rulers" shortcut="⇧R" placement="end">
        <ToggleButton id="rulers" aria-label="Rulers">
          <Icon name="ruler" />
        </ToggleButton>
      </WithTooltip>
    </ToggleButtonGroup>
  )
}

/** The zoom as one menu, as Paper’s, with its steps inside */
function Zoom() {
  const zoom = useStore((state) => state.viewport.zoom)
  const fit = useStore((state) => state.fit)
  const percent = Math.round(zoom * 100)
  return (
    <MenuTrigger>
      <Button variant="ghost" aria-label={fit ? `Zoom, fitting the view at ${percent}%` : `Zoom, ${percent}%`} end={<Icon name="chevron-down" />}>
        <span className="tabular-nums">{fit ? `Fit ${percent}%` : `${percent}%`}</span>
      </Button>
      <Menu placement="bottom start">
        <MenuItem textValue="Zoom in" onAction={() => actions.zoomStep(1)}>
          Zoom in
          <Keyboard>⌘+</Keyboard>
        </MenuItem>
        <MenuItem textValue="Zoom out" onAction={() => actions.zoomStep(-1)}>
          Zoom out
          <Keyboard>⌘−</Keyboard>
        </MenuItem>
        <MenuSeparator />
        <MenuItem textValue="Fit" onAction={actions.fitArtboard}>
          Fit
          <Keyboard>⇧1</Keyboard>
        </MenuItem>
        <MenuItem textValue="Zoom to selection" onAction={actions.zoomToSelection}>
          Zoom to selection
          <Keyboard>⇧2</Keyboard>
        </MenuItem>
        <MenuSeparator />
        <MenuItem onAction={() => actions.zoomTo(0.5)}>50%</MenuItem>
        <MenuItem textValue="100%" onAction={() => actions.zoomTo(1)}>
          100%
          <Keyboard>⇧0</Keyboard>
        </MenuItem>
        <MenuItem onAction={() => actions.zoomTo(2)}>200%</MenuItem>
      </Menu>
    </MenuTrigger>
  )
}

function Export() {
  const artboard = useStore((state) => state.doc.artboard)
  const project = useStore((state) => state.library.projects.find((each) => each.pages.some((page) => page.id === state.page))!)
  const [working, setWorking] = useState(false)
  const run = async (work: () => Promise<unknown>) => {
    setWorking(true)
    try {
      await work()
    } finally {
      setWorking(false)
    }
  }
  return (
    <MenuTrigger>
      <Button variant="primary" start={<Icon name="square-and-arrow-up" />}>
        {working ? 'Exporting…' : 'Export'}
      </Button>
      <Menu placement="bottom end">
        <MenuSection>
          <Header>This page</Header>
          {[1, 2, 3].map((scale) => (
            <MenuItem key={scale} textValue={`PNG at ${scale}x`} onAction={() => void run(() => actions.exportImage(scale))}>
              PNG at {scale}x
              <span className="text-muted tabular-nums">
                {artboard.width * scale} × {artboard.height * scale}
              </span>
              {scale === 2 && <Keyboard>⇧⌘E</Keyboard>}
            </MenuItem>
          ))}
        </MenuSection>
        <MenuSection>
          <Header>{`${project.name}, ${project.pages.length === 1 ? '1 page' : `${project.pages.length} pages`}`}</Header>
          {[1, 2, 3].map((scale) => (
            <MenuItem key={scale} textValue={`Every page at ${scale}x`} onAction={() => void run(() => actions.exportProject(project.id, scale))}>
              Every page at {scale}x…
            </MenuItem>
          ))}
        </MenuSection>
      </Menu>
    </MenuTrigger>
  )
}

/** The pages’ head, as Paper’s: Parchment’s mark and the tool’s name, and the button that hides them */
export function Title() {
  return (
    <div className="flex h-12 shrink-0 items-center gap-1 pr-1 pl-4">
      <div className="flex-1">
        <ToolTitle name="Device" />
      </div>
      <SidebarToggle />
    </div>
  )
}

function SidebarToggle() {
  const pages = useStore((state) => state.settings.pages)
  return (
    <WithTooltip tooltip={pages ? 'Hide pages' : 'Show pages'} placement={pages ? 'bottom' : 'end'}>
      <ToggleButton aria-label="Pages" isSelected={pages} onChange={() => actions.toggle('pages')}>
        <Icon name="sidebar-left" />
      </ToggleButton>
    </WithTooltip>
  )
}

/** A copy of the page, each screenshot a screen further down where it can go */
function DuplicateImage() {
  return (
    <WithTooltip tooltip="Duplicate image, each screenshot a screen further down" shortcut="⇧⌘D" placement="end">
      <Button variant="ghost" shape="full" aria-label="Duplicate image" onPress={() => void actions.duplicateImage()}>
        <Icon name="square-on-square" />
      </Button>
    </WithTooltip>
  )
}

/** The tools, in a column beside the pages, as Paper has them: making, placing, then undo */
export function Tools() {
  const pages = useStore((state) => state.settings.pages)
  const { name, screen } = actions.defaultModel
  return (
    <Bar aria-label="Tools" orientation="vertical" className="w-12 shrink-0 py-2">
      {!pages && (
        <>
          <SidebarToggle />
          <Separator />
        </>
      )}
      <WithTooltip tooltip={`Add device, ${name} ${screen.width} × ${screen.height}`} placement="end">
        <Button variant="ghost" shape="full" aria-label="Add device" onPress={() => actions.addDefaultDevice()}>
          <Icon name="plus" />
        </Button>
      </WithTooltip>
      <DuplicateImage />
      <Separator />
      <Placing />
      <Separator />
      <UndoRedo />
    </Bar>
  )
}

/** The view and what leaves it, atop the inspector, or floating at the canvas’s corner while it’s hidden */
export function ViewBar() {
  const inspector = useStore((state) => state.settings.inspector)
  return (
    <Bar
      aria-label="View"
      className={cx(
        'shrink-0 flex-nowrap',
        inspector ? 'h-12 border-b border-bleed/8 px-2' : 'pointer-events-auto rounded-xl bg-overlay p-1 shadow-floating [--bleed:var(--overlay-bleed)]',
      )}
    >
      <Zoom />
      <div className="flex-1" />
      <AppearanceMenu />
      <Export />
      <WithTooltip tooltip={inspector ? 'Hide inspector' : 'Show inspector'} placement="bottom">
        <ToggleButton aria-label="Inspector" isSelected={inspector} onChange={() => actions.toggle('inspector')}>
          <Icon name="sidebar-right" />
        </ToggleButton>
      </WithTooltip>
    </Bar>
  )
}
