# Table Best Practices Guide (Angular)

This guide uses the current character table implementation as a reference and sets the standard for future tables in the project.

## Goal

Standardize how table data is prepared and presented to maintain:

- Predictable, testable code.
- Clean templates.
- Strong performance with Angular Signals + OnPush.
- Accessibility aligned with WCAG/AXE.

## Core Principles

1. Separate **domain data** from **presentation data**.
2. Keep templates declarative and free of complex business logic.
3. Derive state with `computed()` and avoid duplicated state.
4. Design for testing (unit + e2e) from the beginning.

## Do

### 1) Prepare a table View Model

**Do**: map API responses to UI-ready rows (for example, `tableRows`).

**Why**:

- Avoids complex conditionals in HTML.
- Centralizes visual business rules (icons, labels, actions).
- Simplifies transformation unit tests.

### 2) Use pure functions for presentation rules

**Do**: encapsulate rules such as:

- `status -> icon`
- `gender -> action label`

**Why**:

- They are easy to cover with edge-case tests.
- They avoid logic duplication across components.

### 3) Keep local state with Signals

**Do**: use `signal()` for filters/pagination and `computed()` for derived values.

**Why**:

- Fewer side effects.
- Clear reactive flow.

### 4) Ensure accessibility for non-text elements

**Do**: when using icons instead of text, add `aria-label`/`title`.

**Why**:

- Screen readers need semantics equivalent to visible text.

### 5) Design stable test selectors

**Do**: use `data-testid` on key elements (filters, pagination, actions).

**Why**:

- Makes e2e tests resilient to cosmetic class/style changes.

## Don't

### 1) Do not put business rules in templates

**Don't**: use multiple ternaries or nested `@if` blocks to decide labels/actions.

**Problem**:

- It hurts maintainability and readability.
- It increases inconsistency risk.

### 2) Do not use `any` for events when typing is possible

**Don't**: overuse casts in templates.

**Problem**:

- You lose type checking.
- It hides compile-time errors.

### 3) Do not couple all data logic to one component

**Don't**: keep queries, mappings, and UI rules in one file as scope grows.

**Problem**:

- The component becomes hard to evolve.
- Reusability drops.

## Concrete Presentation Rules (Reference)

For this use case:

- `gender = Male` => `Order food` button
- `gender = Female` => `Let's go to the spa` button
- Other genders => no button (visual placeholder)
- `status` is shown as an icon:
  - `Alive` => `🟢`
  - `Dead` => `☠️`
  - `unknown` => `❓`

## Recommended Architecture Pattern

1. **Data source**: service/facade fetches raw data.
2. **Mapper**: transforms domain -> row view model.
3. **Component**: only orchestrates state and consumes view model.
4. **Template**: declarative rendering without complex business rules.

## Testing Strategy

### Unit

- Presentation mappings (`status -> icon`, `gender -> action`).
- Nominal and edge cases (null/unknown/no results).

### E2E

- Full flow for filters + pagination.
- Accessible icon verification (`aria-label`).
- Action verification by gender.

## Pull Request Checklist (Tables)

- [ ] A row view model exists.
- [ ] The template does not contain complex business logic.
- [ ] Loading/error/empty states are covered.
- [ ] Non-text visual elements include accessibility attributes.
- [ ] Mapping unit tests are included.
- [ ] Main flow e2e coverage exists.

Reusable template: [docs/templates/table-checklist.md](templates/table-checklist.md)

## When to Refactor into a Service

Refactor immediately if:

- The component exceeds ~250–300 lines with business rules.
- Mappings are repeated in more than one component.
- Variants of the same table are needed across multiple screens.
