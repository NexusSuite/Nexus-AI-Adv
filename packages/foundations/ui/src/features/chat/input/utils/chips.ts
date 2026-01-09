import { EditorView, Decoration, WidgetType, DecorationSet, ViewUpdate, ViewPlugin } from '@codemirror/view'
import { EditorSelection } from '@codemirror/state'
import { ChipType, ChipData } from '../types'
import { chipStore } from './chipStore'

class DividerWidget extends WidgetType {
  toDOM() {
    const hr = document.createElement('div')
    hr.className = 'my-4 border-t-2 border-muted-foreground/10 w-full rounded-full'
    return hr
  }
}

class BulletWidget extends WidgetType {
  toDOM() {
    const span = document.createElement('span')
    span.className = 'text-primary font-bold mr-2 ml-1 select-none'
    span.innerHTML = '●'
    return span
  }
}

class ChipWidget extends WidgetType {
  constructor(
    readonly title: string,
    readonly type: ChipType,
    readonly refId: string
  ) {
    super()
  }

  eq(other: ChipWidget) {
    return other.title === this.title && other.type === this.type && other.refId === this.refId
  }

  toDOM(view: EditorView) {
    const span = document.createElement('span')
    span.className = 'inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-primary/10 text-primary text-[13px] font-bold border border-primary/20 cursor-default select-none mx-1 transition-all hover:bg-primary/20 active:scale-95 group cm-chip'
    span.dataset.chipRef = this.refId
    span.draggable = true

    // Icon
    const icon = document.createElement('span')
    icon.innerHTML = this.type === 'image'
      ? '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/></svg>'
      : this.type === 'link'
        ? '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>'
        : this.type === 'code'
          ? '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>'
          : '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/></svg>'
    span.appendChild(icon)

    // Label
    const text = document.createElement('span')
    text.className = 'max-w-[120px] truncate'
    text.textContent = this.title
    span.appendChild(text)

    // Delete Button
    const delBtn = document.createElement('button')
    delBtn.className = 'ml-1 p-0.5 hover:text-destructive rounded-full opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center'
    delBtn.innerHTML = '<svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6L6 18M6 6l12 12"/></svg>'

    delBtn.onmousedown = (e) => e.stopPropagation()
    delBtn.onclick = (e) => {
      e.preventDefault()
      e.stopPropagation()
      const pos = view.posAtDOM(span)
      if (pos !== null) {
        window.dispatchEvent(new CustomEvent('close-chip-card'))
        const fullRaw = `[${this.title}][chip:${this.type}](ref:${this.refId})`
        view.dispatch({ changes: { from: pos, to: pos + fullRaw.length, insert: '' } })
      }
    }
    span.appendChild(delBtn)

    // Selection logic
    span.onmousedown = (e) => {
      if (e.target === delBtn || delBtn.contains(e.target as Node)) return
      if (e.detail === 1) {
        const pos = view.posAtDOM(span)
        if (pos !== null) {
          const fullRaw = `[${this.title}][chip:${this.type}](ref:${this.refId})`
          view.dispatch({ selection: EditorSelection.range(pos, pos + fullRaw.length) })
        }
      }
    }

    // Double click -> Preview
    span.ondblclick = (e) => {
      e.preventDefault()
      e.stopPropagation()
      const pos = view.posAtDOM(span)
      const data = chipStore.get(this.refId)
      if (pos !== null && data) {
        const fullRaw = `[${this.title}][chip:${this.type}](ref:${this.refId})`
        window.dispatchEvent(new CustomEvent('show-chip-card', {
          detail: {
            label: this.title,
            type: this.type,
            content: data.content,
            from: pos,
            to: pos + fullRaw.length,
            rect: span.getBoundingClientRect(),
            refId: this.refId,
            isFromEditor: true,
            editable: true
          }
        }))
      }
    }

    // Drag support
    span.ondragstart = (e) => {
      const pos = view.posAtDOM(span)
      if (pos === null) return
      const fullRaw = `[${this.title}][chip:${this.type}](ref:${this.refId})`
      e.dataTransfer?.setData('text/plain', fullRaw)
      e.dataTransfer?.setData('application/x-nexus-chip-pos', pos.toString())
      e.dataTransfer!.effectAllowed = 'move'
      span.classList.add('opacity-40')
    }

    span.ondragend = () => span.classList.remove('opacity-40')

    return span
  }
}

const chipRegex = /\[([^\]]+)\]\[chip:([^\]]+)\]\(ref:([^)]+)\)/g

function getLivePreview(view: EditorView) {
  const decorations: any[] = []
  const atomic: any[] = []
  const selection = view.state.selection.main
  const activeLine = view.state.doc.lineAt(selection.head).number

  for (const { from, to } of view.visibleRanges) {
    let pos = from
    while (pos < to) {
      const line = view.state.doc.lineAt(pos)
      const isLineActive = line.number === activeLine

      // 1. Divider Line (---)
      if (!isLineActive && line.text.trim() === '---') {
        decorations.push(Decoration.replace({ widget: new DividerWidget() }).range(line.from, line.to))
      }

      // 2. Bullets (- )
      if (!isLineActive && line.text.startsWith('- ')) {
        decorations.push(Decoration.replace({ widget: new BulletWidget() }).range(line.from, line.from + 2))
      }

      // 3. Chips - ALWAYS render as widgets
      let match
      while (match = chipRegex.exec(line.text)) {
        const start = line.from + match.index
        const end = start + match[0].length

        const deco = Decoration.replace({
          widget: new ChipWidget(match[1], match[2] as ChipType, match[3])
        })
        decorations.push(deco.range(start, end))
        atomic.push(deco.range(start, end))
      }
      pos = line.to + 1
    }
  }
  return { decos: Decoration.set(decorations, true), atomic: Decoration.set(atomic, true) }
}

export const chipsPlugin = ViewPlugin.fromClass(
  class {
    decorations: DecorationSet
    atomic: DecorationSet
    constructor(view: EditorView) {
      const { decos, atomic } = getLivePreview(view)
      this.decorations = decos
      this.atomic = atomic
    }
    update(update: ViewUpdate) {
      if (update.docChanged || update.viewportChanged || update.selectionSet) {
        const { decos, atomic } = getLivePreview(update.view)
        this.decorations = decos
        this.atomic = atomic
      }
    }
  },
  {
    decorations: v => v.decorations,
    provide: plugin => EditorView.atomicRanges.of(view => view.plugin(plugin)?.atomic || Decoration.none)
  }
)

export function insertChip(view: EditorView, data: ChipData) {
  const refId = chipStore.register(data)
  const text = `[${data.label}][chip:${data.type}](ref:${refId})`
  view.dispatch(view.state.replaceSelection(text + ' '))
  setTimeout(() => view.requestMeasure(), 0)
}
