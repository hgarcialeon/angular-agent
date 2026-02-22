# Feature Architecture Guide (Scalable)

This guide defines how to organize features so the project can scale to multiple tables and dashboards without tightly coupling components.

## Goal

Maintain an architecture that is consistent, testable, and easy to extend.

## Recommended Structure

```text
src/app/
  layouts/
    main-shell/
  features/
    <feature-name>/
      domain/
        *.types.ts
        *-mapper.ts
      data-access/
        *-service.ts
      pages/
        *-page.ts
        *-page.html
        *-page.scss
      ui/
        (optional) reusable presentational components
```

## Layer Responsibilities

### `domain/`

- Business types (`*.types.ts`).
- Pure transformation rules (`*-mapper.ts`).
- No Angular dependencies.

**Current example**
- `character.types.ts`
- `character-table.mapper.ts`

### `data-access/`

- API integration (GraphQL/REST).
- Basic normalization of responses and infrastructure errors.
- Contains no visual logic.

**Current example**
- `characters-graphql.service.ts`

### `pages/`

- Screen-level state orchestration (`signal`, `computed`, navigation).
- UI composition and calls to `data-access`.
- Each page represents a functional route.

**Current example**
- `characters-page`
- `character-action-page`

### `ui/` (optional)

- Reusable presentational components (generic table, filters, cards).
- No routing or direct fetching dependencies.

## Routing Rules

- Use a layout shell for primary navigation.
- Define child routes per feature.
- Keep business routes clear and predictable.

**Current example**
- `/characters`
- `/actions/:action/:characterId`
- `/orders`
- `/analytics`

## Naming Conventions

- Page: `<feature>-page.ts`
- Data-access service: `<feature>-<provider>.service.ts`
- Mapper: `<feature>-<target>.mapper.ts`
- Types: `<feature>.types.ts`

## Do / Don't

### Do

- Keep mappers pure in `domain`.
- Use `computed()` for view models.
- Use lazy routes in feature pages.
- Define `data-testid` on critical flow points.

### Don't

- Do not place entities/types inside components.
- Do not mix GraphQL fetching with visual logic in templates.
- Do not duplicate transformation rules across multiple pages.

## Checklist for New Features

- [ ] Create `features/<name>/` with `domain`, `data-access`, and `pages`.
- [ ] Define domain types first.
- [ ] Implement data service with error handling.
- [ ] Implement mapper for the view model.
- [ ] Create page with reactive state and simple template.
- [ ] Register lazy route in `app.routes.ts`.
- [ ] Add unit tests for critical mappers/services.
- [ ] Add E2E coverage for the main flow.
