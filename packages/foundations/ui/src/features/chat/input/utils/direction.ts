import { Compartment } from '@codemirror/state'
import { EditorView } from '@codemirror/view'

export const directionCompartment = new Compartment()

export const detectDirection = (text: string): 'ltr' | 'rtl' => {
    if (!text.trim()) return 'ltr'
    const arabicPat = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/
    const firstChar = text.trim().charAt(0)
    return arabicPat.test(firstChar) ? 'rtl' : 'ltr'
}

export const setDirection = (view: EditorView, dir: 'ltr' | 'rtl') => {
    if (view.dom.dir !== dir) {
        view.dom.dir = dir
        view.dispatch({
            effects: directionCompartment.reconfigure(EditorView.contentAttributes.of({ dir }))
        })
    }
}
