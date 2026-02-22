# Future Development Agents Plan

This document defines how to introduce specialized agents to accelerate Angular project development while preserving quality, security, and technical consistency.

## 1) Goal

- Scale delivery without degrading architecture, accessibility, or testing quality.
- Assign clear responsibilities by task type.
- Standardize handoffs between agents to reduce rework.

## 2) Operating Principles

- **Single responsibility per agent:** each agent owns a specific domain.
- **Modern Angular first:** standalone, signals, `OnPush`, and control flow (`@if`, `@for`, `@switch`).
- **Mandatory accessibility:** comply with WCAG AA and AXE criteria.
- **Verifiable quality:** every change must include validation (unit/e2e/tests as applicable).
- **Small and reversible changes:** focused pull requests that are easy to audit.

## 3) Initial Agent Catalog

### A. Angular Feature Agent

- Implements new product functionality in `features/*`.
- Preserves separation across `domain/`, `data-access/`, `pages/`, and `ui/`.
- Delivers lazy routes and signal-based state.

### B. UI/Design System Agent

- Maintains visual consistency and style tokens.
- Avoids hardcoded styles outside shared conventions.
- Ensures reusable patterns in `shared/ui/*`.

### C. Data Access Agent

- Implements GraphQL/REST integrations and infrastructure error handling.
- Standardizes typed contracts and domain mappers.
- Optimizes calls and avoids UI logic in services.

### D. Quality & Testing Agent

- Covers critical flows with unit + e2e tests.
- Prevents regressions in i18n, navigation, and the main table flow.
- Maintains stable test selectors (`data-testid`).

### E. i18n & Content Agent

- Maintains translation keys, fallback behavior, and ES/EN consistency.
- Detects hardcoded strings in templates/components.
- Validates bilingual UX for empty, error, and loading states.

### F. Refactor & Architecture Agent

- Reduces technical debt through incremental changes.
- Removes fragile patterns (for example, `::ng-deep`) and simplifies dependencies.
- Preserves current behavior and compatibility.

## 4) Agent Input/Output Contract

## Minimum input

- Task description and acceptance criteria.
- Scope (allowed files/folders).
- Constraints (do not break APIs, do not touch global styles, etc.).

## Minimum output

- Summary of changes by file.
- Evidence of executed validation.
- Remaining risks and next steps.

## 5) Workflow Across Agents

1. **Planner Agent (temporary/manual at first)** breaks work into subtasks.
2. **Implementation** by the domain owner agent.
3. **Quality Agent** validates tests and critical paths.
4. **Architecture Agent** reviews consistency and technical debt.
5. **Final delivery** with a release checklist.

## 6) Quality Rules (Definition of Done)

A task is complete only if:

- It compiles and passes relevant tests (`test`/`e2e` where applicable).
- It does not introduce known accessibility violations.
- It follows the project’s modern Angular patterns.
- It includes i18n for user-visible text.
- It documents decisions when technical trade-offs exist.

## 7) Phased Implementation Plan

### Phase 1 (foundation, immediate)

- Formalize this plan.
- Create base prompts per agent in `.github/agents/`.
- Define a shared handoff checklist.

### Phase 2 (operational)

- Execute first real tasks with 2 agents: Feature + Quality.
- Measure delivery time, defects, and rework.
- Adjust boundaries and responsibilities.

### Phase 3 (scale)

- Add UI Agent + Data Access Agent + i18n Agent.
- Standardize change and validation templates.
- Automate pre-PR review with minimum quality gates.

## 8) Success Metrics

- Lead time per task.
- Regression rate per sprint.
- Critical-flow coverage (unit/e2e).
- Percentage of PRs passing validation on first attempt.
- Accessibility issues detected after merge.

## 9) Immediate Next Step

Create agent specification files under `.github/agents/` in this order:

1. `feature.agent.md`
2. `quality.agent.md`
3. `data-access.agent.md`
4. `ui.agent.md`
5. `i18n.agent.md`
6. `architecture.agent.md`

Each file must include: mission, scope, limits, output checklist, and examples of valid/invalid tasks.
