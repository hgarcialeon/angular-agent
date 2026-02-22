# Table PR Checklist Template

Use this template when opening PRs that include tables or table presentation changes.

## Context

- Module/feature:
- Data source (API/service):
- Owner:
- Date:

## Architecture Review

- [ ] Domain data and presentation data are separated (row view model exists).
- [ ] Mapping logic (for example, status -> icon, type -> action) is encapsulated and not in the template.
- [ ] The component keeps single responsibility (if it grows, logic moved to service/facade/util).

## Template Review

- [ ] Template uses modern control flow (`@if`, `@for`, `@switch`) where applicable.
- [ ] Stable `track` values are used in iterations (`id` or unique key).
- [ ] No complex business logic is embedded in HTML.

## Accessibility Review

- [ ] Non-text icons have accessible alternatives (`aria-label`, `title`, helper text, etc.).
- [ ] Loading/error/empty states are announced correctly (`aria-live`, `role="alert"`, etc.).
- [ ] Table controls (filters, pagination, action buttons) are keyboard navigable with visible focus.

## State and Performance Review

- [ ] Local state is implemented with `signal()`/`computed()` or a clear reactive equivalent.
- [ ] No duplicated state that can be derived.
- [ ] Unnecessary renders/recomputations are avoided.

## Testing Review

### Unit tests
- [ ] Cover presentation mappings (nominal and edge cases).
- [ ] Cover empty and error states.

### E2E
- [ ] Cover the main flow (filters, search, pagination, row actions).
- [ ] Use stable selectors (`data-testid` or accessible roles).

## Security and Operations

- [ ] Dependencies installed under a Node version supported by `engines`.
- [ ] No unsafe bypasses were used (`--ignore-engines`, etc.) to complete the change.

## Validation Evidence

- Unit tests:
  - Command:
  - Result:
- E2E:
  - Command:
  - Result:
- Screenshots/traces/reports:

## Final Notes

- Known risks:
- Future work:
