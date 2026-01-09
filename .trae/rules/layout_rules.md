# Layout and Panels Rules

## 1. Main Layout
- `MainLayout` is the primary shell for multi-panel pages.
- Left panel: navigation, search, and list views.
- Center: main content (e.g., `ChatMain`).
- Right panel: contextual side information (e.g., `ChatSidebar`).

## 2. Panels
- Panels must be flexible in height and width and respect resizable behavior.
- `RightPanel`:
  - Header contains tools such as expand/restore only.
  - Body content is fully controlled by the active page (e.g., chat).

## 3. Chat Page
- `ChatPage` orchestrates:
  - `ChatList` in the left panel.
  - `ChatMain` in the center.
  - `ChatSidebar` in the right panel.
- `RIGHT_PANEL_TABS` configure the visible tabs; currently Activity only.

