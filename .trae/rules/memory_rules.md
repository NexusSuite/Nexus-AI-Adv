# Nexus Memory Rules

## 1. Purpose
- Capture Omar's decisions, patterns, and constraints in a structured way.
- Make those decisions discoverable for future tasks so behavior stays consistent as the project grows.

## 2. What Belongs in Memory
- Cross-cutting rules (naming, layout patterns, interaction patterns).
- Non-obvious UX decisions (e.g., how chat grouping works, when to show certain actions).
- Contracts between features (e.g., how ChatMain and ChatSidebar coordinate).

## 3. When to Read
- At the start of any feature-level task or refactor.
- Before touching core flows (chat, editor, orchestrator, memory, labs).

## 4. When to Write
- After introducing or changing:
  - A reusable UI pattern.
  - A behavioral rule (e.g., how modes switch, how tabs interact).
  - A new architectural constraint.

## 5. Conflict Handling
- If new instructions conflict with existing memory entries:
  - Prefer the latest explicit instruction from Omar.
  - Flag that the relevant memory entities and `.trae/rules` files should be updated to match.

