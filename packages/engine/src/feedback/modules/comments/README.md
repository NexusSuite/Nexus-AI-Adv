# Design Feedback Module

## Overview
The Design Feedback module is a high-precision annotation and collaboration tool built directly into the Nexus editor. It allows designers and developers to pin feedback directly to DOM elements with 100% accuracy using a unique DNA-fingerprinting system.

## Key Features

### 1. High-Precision Targeting (DNA Fingerprinting)
Unlike traditional systems that use generic CSS selectors, Nexus generates a unique "DNA" for every element. This fingerprint combines:
- **Component Identity**: Utilizes `data-oid` attributes for React component tracking.
- **Structural Path**: Maps the full DOM hierarchy (e.g., `body > main > div:nth-of-type(3)`).
- **Positional Integrity**: Ensures markers stay attached to the correct item even in dynamic lists or arrays (like chat bubbles).

### 2. Contextual Markers
- **Visual Distinction**: Markers differentiate between **Components** (Purple) and **Elements** (Amber).
- **Persistent Visibility**: Markers are visible whenever the Feedback Panel is open, providing instant context for all active discussions.
- **Smart Placement**: Markers automatically reposition themselves during window resizing or scrolling.

### 3. Selection & Navigation
- **Unified Selection**: Clicking a feedback item in the sidebar highlights the element in the DOM with a persistent, dashed border.
- **Auto-Scroll**: Selecting an item automatically scrolls the viewport to bring the element into focus.
- **Global Shortcuts**: `Alt + C` toggles the "Select Element" mode for rapid feedback cycles.

### 4. Minimalist Sidebar (Mini-Chat)
- **Direct Collaboration**: Reply to feedback threads with ease.
- **Quick Actions**: "Open in Code" takes you directly to the source file and line.
- **Status Tracking**: Mark feedback as "Resolved" to clean up the UI.

## Operational States

| State | UI Behavior |
|-------|-------------|
| **Active & Picking** | Panel and Floating Button hide. Cursor highlights elements. Markers remain visible. |
| **Active & Panel Open** | Floating Button shows 'X'. Sidebar visible. Markers visible. Selection highlights active element. |
| **Inactive** | Only Floating Button (MessageSquare) is visible. Markers and Sidebar are hidden. |
| **Visual Editor Mode** | All Feedback UI is hidden to prevent interference with style editing. |

## Technical Implementation
- **Store**: Managed via `useFeedbackStore` (Zustand).
- **Positioning**: Uses `getBoundingClientRect()` with viewport-relative coordinates for sub-pixel accuracy.
- **Persistence**: Data is synced via Electron IPC to `comments.json`.
