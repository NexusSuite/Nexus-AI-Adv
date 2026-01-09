import { EditorView } from '@codemirror/view'

export const EditorTheme = EditorView.theme({
  '&': {
    fontSize: '14px',
    height: '100%',
    backgroundColor: 'transparent',
    color: 'var(--foreground)'
  },
  '&.cm-focused': {
    outline: 'none'
  },
  '.cm-content': {
    caretColor: 'var(--primary)',
    fontFamily: 'var(--font-sans)',
    paddingTop: '8px',
    paddingBottom: '8px',
    cursor: 'text'
  },
  '.cm-line': {
    paddingInlineStart: '16px',
    paddingInlineEnd: '10px',
    lineHeight: '1.6',
    wordBreak: 'break-all',
    overflowWrap: 'anywhere'
  },
  '.cm-gutters': {
    backgroundColor: 'transparent',
    color: 'var(--muted-foreground)',
    border: 'none',
    borderInlineEnd: '1px solid var(--border)',
    minWidth: '30px',
    userSelect: 'none',
    cursor: 'default !important',
    zIndex: '50 !important',
    pointerEvents: 'auto !important',
    position: 'relative'
  },
  '.cm-gutter': {
    cursor: 'default !important'
  },
  '.cm-gutterElement': {
    paddingInlineEnd: '8px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'flex-end',
    cursor: 'default !important',
    pointerEvents: 'auto !important',
    '&:hover': {
      color: 'var(--primary)',
    }
  },
  '.cm-activeLineGutter': {
    backgroundColor: 'transparent',
    color: 'var(--primary)',
    fontWeight: 'bold'
  },
  '.cm-activeLine': {
    backgroundColor: 'var(--accent)',
    opacity: '0.1'
  },
  '.cm-cursor': {
    borderLeftColor: 'var(--primary)',
    borderLeftWidth: '2px'
  },
  '.cm-placeholder': {
    color: 'var(--muted-foreground)',
    fontStyle: 'italic',
    paddingInlineStart: '12px'
  },
  '.cm-dropCursor': {
    borderLeft: '2px solid var(--primary)',
    zIndex: '1000',
    pointerEvents: 'none'
  }
})
