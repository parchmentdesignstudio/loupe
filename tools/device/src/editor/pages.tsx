import { Button, Menu, MenuItem, MenuSeparator, MenuTrigger } from '@parchment/ui'
import { useState, type DragEvent, type KeyboardEvent, type ReactNode } from 'react'
import { cx, WithTooltip } from '../ui/controls'
import { Icon } from '../ui/icon'
import * as actions from './actions'
import type { Page, Project } from './document'
import { openPage, useStore } from './store'

// What a drag carries, a page or a project, so a drop knows which
const PAGE = 'application/x-device-page'
const PROJECT = 'application/x-device-project'

type Drop = { kind: 'page'; project: string; index: number } | { kind: 'project'; index: number }

// The name and its field share one box, the field's padding taken back by its margin, so renaming moves nothing:
// the text stays put, the row keeps its height, and the field runs to the row's end over its hidden buttons
const nameBox = 'flex h-7 min-w-0 flex-1 items-center text-left'

/** A row's name, which opens its page, and becomes a field in place to rename it */
function Name({
  name,
  editing,
  current,
  onOpen,
  onEdit,
  onRename,
  onDone,
}: {
  name: string
  editing: boolean
  current?: boolean
  onOpen: () => void
  onEdit: () => void
  onRename: (name: string) => void
  onDone: () => void
}) {
  if (!editing) {
    return (
      // loupe-lint-ignore: a name that opens on a press and renames on a double press, in the row’s own type
      <button
        type="button"
        aria-current={current ? 'page' : undefined}
        onClick={onOpen}
        onDoubleClick={onEdit}
        className={cx(nameBox, 'outline-offset-2 outline-ink focus-visible:outline-2')}
      >
        <span className="truncate">{name}</span>
      </button>
    )
  }
  const keyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    event.stopPropagation()
    if (event.key === 'Enter') event.currentTarget.blur()
    if (event.key === 'Escape') {
      event.currentTarget.value = name
      event.currentTarget.blur()
    }
  }
  return (
    // loupe-lint-ignore: the name edited in place, where a TextField would bring its own box
    <input
      aria-label="Name"
      defaultValue={name}
      autoFocus
      spellCheck={false}
      onFocus={(event) => event.currentTarget.select()}
      onBlur={(event) => {
        onRename(event.currentTarget.value)
        onDone()
      }}
      onKeyDown={keyDown}
      className={cx(nameBox, '-mx-1.5 rounded-md bg-paper px-1.5 text-ink outline-2 -outline-offset-1 outline-accent')}
    />
  )
}

function More({ label, children }: { label: string; children: ReactNode }) {
  return (
    <MenuTrigger>
      <Button
        variant="ghost"
        size="small"
        shape="full"
        aria-label={label}
        className="opacity-0 group-hover:opacity-100 data-[pressed]:opacity-100 data-[focus-visible]:opacity-100"
      >
        <Icon name="ellipsis" />
      </Button>
      <Menu placement="bottom start">{children}</Menu>
    </MenuTrigger>
  )
}

function PageRow({
  page,
  project,
  index,
  current,
  only,
  editing,
  setEditing,
  drop,
  setDrop,
}: {
  page: Page
  project: Project
  index: number
  current: boolean
  only: boolean
  editing: boolean
  setEditing: (id: string | null) => void
  drop: Drop | null
  setDrop: (drop: Drop | null) => void
}) {
  const before = drop?.kind === 'page' && drop.project === project.id && drop.index === index
  const dragOver = (event: DragEvent) => {
    if (!event.dataTransfer.types.includes(PAGE)) return
    event.preventDefault()
    const bounds = event.currentTarget.getBoundingClientRect()
    setDrop({
      kind: 'page',
      project: project.id,
      index: event.clientY > bounds.top + bounds.height / 2 ? index + 1 : index,
    })
  }
  return (
    <li
      draggable={!editing}
      onDragStart={(event) => {
        event.dataTransfer.setData(PAGE, page.id)
        event.dataTransfer.effectAllowed = 'move'
      }}
      onDragOver={dragOver}
      className={cx(
        'group relative flex items-center gap-1 rounded-lg py-0.5 pr-1 pl-7',
        current ? 'bg-bleed/8 text-ink' : 'text-muted hover:bg-bleed/4 hover:text-ink',
      )}
    >
      {before && <span aria-hidden="true" className="absolute inset-x-1 -top-px h-0.5 rounded-full bg-accent" />}
      <Name
        name={page.name}
        editing={editing}
        current={current}
        onOpen={() => openPage(page.id)}
        onEdit={() => setEditing(page.id)}
        onRename={(name) => actions.renamePage(page.id, name)}
        onDone={() => setEditing(null)}
      />
      {!editing && (
        <More label={`More for ${page.name}`}>
          <MenuItem onAction={() => setEditing(page.id)}>Rename</MenuItem>
          <MenuItem onAction={() => actions.duplicatePage(page.id)}>Duplicate</MenuItem>
          <MenuSeparator />
          <MenuItem isDisabled={only} onAction={() => actions.deletePage(page.id)}>
            Delete
          </MenuItem>
        </More>
      )}
    </li>
  )
}

function ProjectGroup({
  project,
  index,
  open,
  only,
  editing,
  setEditing,
  drop,
  setDrop,
}: {
  project: Project
  index: number
  open: string
  only: boolean
  editing: string | null
  setEditing: (id: string | null) => void
  drop: Drop | null
  setDrop: (drop: Drop | null) => void
}) {
  const [collapsed, setCollapsed] = useState(false)
  const holdsOpen = project.pages.some((page) => page.id === open)
  const shut = collapsed && !holdsOpen
  const renaming = editing === project.id
  const before = drop?.kind === 'project' && drop.index === index
  const after = drop?.kind === 'page' && drop.project === project.id && drop.index === project.pages.length

  const dragOver = (event: DragEvent) => {
    if (event.dataTransfer.types.includes(PROJECT)) {
      event.preventDefault()
      const bounds = event.currentTarget.getBoundingClientRect()
      setDrop({
        kind: 'project',
        index: event.clientY > bounds.top + bounds.height / 2 ? index + 1 : index,
      })
    } else if (event.dataTransfer.types.includes(PAGE)) {
      event.preventDefault()
      setDrop({
        kind: 'page',
        project: project.id,
        index: project.pages.length,
      })
    }
  }

  return (
    <li className="relative flex flex-col gap-px">
      {before && <span aria-hidden="true" className="absolute inset-x-1 -top-1 h-0.5 rounded-full bg-accent" />}
      <div
        draggable={!renaming}
        onDragStart={(event) => {
          event.dataTransfer.setData(PROJECT, project.id)
          event.dataTransfer.effectAllowed = 'move'
        }}
        onDragOver={dragOver}
        className="group flex items-center gap-1 rounded-lg py-0.5 pr-1 pl-1 font-medium text-ink hover:bg-bleed/4"
      >
        {/* loupe-lint-ignore: a 20px chevron in the row, smaller than a Button goes */}
        <button
          type="button"
          aria-expanded={!shut}
          aria-label={shut ? `Show ${project.name}’s pages` : `Hide ${project.name}’s pages`}
          onClick={() => setCollapsed(!collapsed)}
          className="grid size-5 shrink-0 place-items-center rounded text-muted outline-offset-1 outline-ink focus-visible:outline-2"
        >
          <Icon name={shut ? 'chevron-right' : 'chevron-down'} />
        </button>
        <Name
          name={project.name}
          editing={renaming}
          onOpen={() => openPage(project.pages[0].id)}
          onEdit={() => setEditing(project.id)}
          onRename={(name) => actions.renameProject(project.id, name)}
          onDone={() => setEditing(null)}
        />
        {!renaming && (
          <>
            <WithTooltip tooltip="New page">
              <Button
                variant="ghost"
                size="small"
                shape="full"
                aria-label={`New page in ${project.name}`}
                className="opacity-0 group-hover:opacity-100 data-[focus-visible]:opacity-100"
                onPress={() => {
                  setCollapsed(false)
                  actions.addPage(project.id)
                }}
              >
                <Icon name="plus" />
              </Button>
            </WithTooltip>
            <More label={`More for ${project.name}`}>
              <MenuItem onAction={() => setEditing(project.id)}>Rename</MenuItem>
              <MenuItem onAction={() => actions.duplicateProject(project.id)}>Duplicate</MenuItem>
              <MenuItem onAction={() => void actions.exportProject(project.id, 2)}>Export every page at 2x…</MenuItem>
              <MenuSeparator />
              <MenuItem isDisabled={only} onAction={() => actions.deleteProject(project.id)}>
                Delete
              </MenuItem>
            </More>
          </>
        )}
      </div>
      {!shut && (
        <ul className="relative flex flex-col gap-px">
          {project.pages.map((page, pageIndex) => (
            <PageRow
              key={page.id}
              page={page}
              project={project}
              index={pageIndex}
              current={page.id === open}
              only={only && project.pages.length === 1}
              editing={editing === page.id}
              setEditing={setEditing}
              drop={drop}
              setDrop={setDrop}
            />
          ))}
          {after && <span aria-hidden="true" className="absolute inset-x-1 -bottom-px h-0.5 rounded-full bg-accent" />}
        </ul>
      )}
    </li>
  )
}

/** Projects, each a run of pages, and each page one artboard and one image */
export function Pages() {
  const projects = useStore((state) => state.library.projects)
  const open = useStore((state) => state.page)
  const [editing, setEditing] = useState<string | null>(null)
  const [drop, setDrop] = useState<Drop | null>(null)

  const onDrop = (event: DragEvent) => {
    event.preventDefault()
    const page = event.dataTransfer.getData(PAGE)
    const project = event.dataTransfer.getData(PROJECT)
    if (drop?.kind === 'page' && page) actions.movePage(page, drop.project, drop.index)
    if (drop?.kind === 'project' && project) actions.moveProject(project, drop.index)
    setDrop(null)
  }

  return (
    <nav aria-label="Pages" className="flex flex-col gap-2 p-2" onDrop={onDrop} onDragEnd={() => setDrop(null)}>
      <div className="flex items-center justify-between pl-2">
        <h2 className="font-mono text-label text-muted">Projects</h2>
        <WithTooltip tooltip="New project">
          <Button variant="ghost" size="small" shape="full" aria-label="New project" onPress={actions.addProject}>
            <Icon name="plus" />
          </Button>
        </WithTooltip>
      </div>
      <ul className="flex flex-col gap-2">
        {projects.map((project, index) => (
          <ProjectGroup
            key={project.id}
            project={project}
            index={index}
            open={open}
            only={projects.length === 1}
            editing={editing}
            setEditing={setEditing}
            drop={drop}
            setDrop={setDrop}
          />
        ))}
      </ul>
    </nav>
  )
}
