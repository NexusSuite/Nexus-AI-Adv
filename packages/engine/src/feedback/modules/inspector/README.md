# Code Explorer Module

## Overview
The Code Explorer is a developer productivity tool that provides a bridge between the running application's UI and its source code. It allows developers to "Inspect" any element on the screen and jump directly to its definition in their IDE.

## Key Features

### 1. Unified Inspector
- **Instant Mode**: Activated via `Alt + X`.
- **Intelligent Discovery**: Scans elements to find build-time injected metadata (`data-n-path`, `data-n-line`) or live React Fiber debug sources.
- **Visual Feedback**: Highlights elements with a purple border (for Components) or blue border as you hover, indicating what is inspectable.

### 2. Deep Linking to Source
- **One-Click Navigation**: Clicking an element while in Code Explorer mode immediately sends an IPC signal to the backend to open the exact file and line in the default editor (VS Code, Cursor, etc.).
- **Automatic Exit**: The module intelligently deactivates itself after a selection is made, allowing you to get back to work instantly.

### 3. Integrated Architecture
- **Shared Picking Engine**: Uses the same high-precision picking logic as the Design Feedback module, ensuring consistent interaction patterns across the Nexus Tooling Suite.
- **Zero Configuration**: Requires no manual setup for components that use the standard Nexus build pipeline.

## Operational Logic

1. **Activation**: User presses `Alt + X`. This enters the `code` mode and enables picking.
2. **Hover**: As the user moves the mouse, the system identifies the underlying element and its source metadata.
3. **Selection**: User clicks an element.
4. **Resolution**: The system extracts the `filePath` and `lineNumber`.
5. **Execution**: The `window.feedbackAPI.openInCode` API is called.
6. **Cleanup**: The mode is reset to `null`, and picking is disabled.

## Technical Details
- **Store**: State managed via `useCodeExplorerStore` (Zustand).
- **Metadata Detection**: 
    1. Check for `data-n-path`.
    2. Fallback to `__reactFiber$` debug source properties.
- **IPC**: Communicates via Electron bridge to the backend filesystem/command handler.
