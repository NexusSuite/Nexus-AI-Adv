import { showTooltip } from '@codemirror/view'
import { StateField, StateEffect } from '@codemirror/state'

// Effects to control the menu
export const setMenuVisible = StateEffect.define<{ x: number, y: number, type: 'slash' | 'selection' } | null>()

interface MenuState {
    show: boolean
    x: number
    y: number
    type: 'slash' | 'selection'
}

export const menuStateField = StateField.define<MenuState>({
    create() { return { show: false, x: 0, y: 0, type: 'slash' } },
    update(value, tr) {
        for (let e of tr.effects) {
            if (e.is(setMenuVisible)) {
                if (e.value) return { show: true, ...e.value }
                return { ...value, show: false }
            }
        }

        // Auto-hide on cursor change or typing if not slash
        if (tr.selection || tr.docChanged) {
            return { ...value, show: false }
        }

        return value
    },
    provide: f => showTooltip.from(f, val => {
        if (!val.show) return null
        return {
            pos: 0,
            above: true,
            arrow: true,
            create: () => {
                const dom = document.createElement('div')
                dom.className = 'nexus-editor-tooltip'
                return { dom }
            }
        }
    })
})

export const floatingMenuPlugin = [menuStateField]
