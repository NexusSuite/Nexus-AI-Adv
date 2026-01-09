# Nexus MCP Usage Rules

## 1. General Principles
- MCP tools are the primary interface to project knowledge and runtime.
- All non-trivial tasks must go through MCP tools instead of guessing or assuming.
- The agent must prefer reading from MCP-backed sources over re-deriving rules from scratch.

## 2. Sequential Thinking
- Run before every task to outline steps and risks.
- Update the plan when the task scope changes.

## 3. Context7
- Use for any cross-file modification to discover references and usage patterns.
- Always inspect call sites before changing a shared component or hook.

## 4. Memory
- Treat Memory as the long-lived brain of the project.
- Before implementing a feature or refactor, read relevant entities to recover past decisions.
- After any significant change, write back:
  - What changed.
  - Why it changed.
  - Any new constraints or patterns introduced.

## 5. Puppeteer
- Use for UI changes to validate:
  - Layout, alignment, and spacing.
  - Overlays, dropdowns, and z-index behavior.
  - Interactive flows that depend on hover, focus, or scroll.

