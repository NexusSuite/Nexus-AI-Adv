# Chat UI Rules

## 1. General
- Chat UI must remain compact, readable, and consistent across user and assistant messages.
- All visual behavior must use Tailwind utility classes via `cn()` and project tokens.

## 2. Message Actions
- Secondary actions (Copy, Reply, Edit, Delete, Like, Dislike, Regenerate) live in:
  - Inline toolbar for the active message.
  - A compact dropdown menu for non-first messages in a group.
- The dropdown for message actions:
  - Uses `DropdownMenu` with styling aligned to the UnifiedSearch filter dropdown.
  - Aligns horizontally centered beside the bubble (left for user, right for assistant).
  - Stays above floating controls such as the scroll-to-bottom button via z-index.

## 3. Right Panel
- Right panel tabs are driven by `RIGHT_PANEL_TABS`.
- Chat right panel currently exposes Activity only; Third Party behavior belongs inside ChatMain.

## 4. Attachment Dock
- AttachmentDock uses a side toggle and category cards.
- Category popovers open above the dock and respect layout direction (user vs assistant).

