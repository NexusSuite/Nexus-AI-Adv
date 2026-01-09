# Nexus Suite Agent Core - Project Rules

## 1. MCP Enforcement & Workflow
### Mandatory MCPs (Always-On)
- **Sequential Thinking**: REQUIRED before every task. Plan steps, analyze dependencies, and predict breaking points.
- **Context7**: REQUIRED for any cross-file modification. Trace all references and usages before editing.
- **Memory**: REQUIRED at the start and end of every non-trivial task to read/write Omar's technical decisions so the agent always knows the current state of the project.
- **Puppeteer**: REQUIRED for UI validation. Capture screenshots and inspect DOM to verify layouts, borders, and spacing.

### Execution Protocol
1. **Analyze**: Use `Sequential Thinking` + `Context7`. If existing rules or memory entries conflict with new instructions, the agent must explicitly request a rules update before proceeding.
2. **Execute**: Minimal code changes, incremental updates, zero unrelated edits.
3. **Verify**: Run `GetDiagnostics` + `Puppeteer` validation (when UI is affected).
4. **Commit**: Update `Memory` with the logic and rationale, and adjust `.trae/rules` files when long‑lived rules change.

## 2. Code Integrity & Hygiene
- **Self-Documenting Code**: Names must fully describe purpose/context.
- **Enterprise Patterns**: Modular, testable, and observable. NO MVP or shortcuts.
- **Pre-Commit Audit**:
  - Unused imports removed.
  - Lint errors zeroed (Run `GetDiagnostics`).
  - Formatting consistent.
  - Purge empty lines and trailing whitespace.

## 3. Architecture & Styling
- **Separation of Concerns**: 
  - Components = Dumb UI shells only.
  - Logic = Hooks and Services.
- **File Discipline**: 
  - PascalCase for Components (`RightPanel.tsx`).
  - camelCase for Hooks (`useMainLayout.ts`).
  - Filename MUST match primary export exactly.
- **Styling Protocol**:
  - Tailwind CSS + `cn()` ONLY.
  - Zero hardcoded values. Use Semantic Tokens only.
  - Layouts must be flexible (Flexible Header, fixed structural borders).

## 4. Safety & Fail-Safe
- **Core Logic Protection**: NEVER alter business logic without explicit instruction.
- **Contract Enforcement**: Existing logic is intentional. Treat it as a binding contract.
- **Ambiguity Rule**: If instructions are unclear, STOP and ask for clarification.
