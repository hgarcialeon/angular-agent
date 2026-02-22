# AngularAgent

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 21.1.4.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

This project uses Playwright for browser-based end-to-end (e2e) tests.

Use a supported Node.js version before installing dependencies:

```bash
nvm use 24.13.1
```

Install browser binaries once:

```bash
yarn e2e:install
```

Run e2e tests:

```bash
yarn e2e
```

To run in headed mode:

```bash
yarn e2e:headed
```

## Early Audit Tools

Use these commands to catch failures as early as possible:

```bash
yarn audit:typecheck
```

Runs strict TypeScript checks for app and tests.

```bash
yarn audit:quick
```

Runs type checks + non-watch unit tests.

```bash
yarn audit:smoke
```

Runs a focused smoke e2e path for fast feedback.

```bash
yarn audit:full
```

Runs quick audit + smoke e2e.

An automated CI workflow is also available at `.github/workflows/early-audit.yml` and runs on pull requests and pushes to main branches.

### Git pre-push guard

This repository includes a native Git `pre-push` hook that runs `yarn audit:quick` to catch failures before code is pushed.

It also includes a native Git `pre-commit` hook that runs `yarn audit:typecheck` for very fast feedback before each commit.

It also includes a native Git `commit-msg` hook that enforces Conventional Commits format:

```text
type(scope?): subject
```

Examples:

```text
feat: add early audit smoke workflow
fix(hooks): validate commit message format
docs(agents): add handoff template
```

Install hooks (also runs automatically on `yarn install` via `prepare`):

```bash
yarn hooks:install
```

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.

## Internal Guides

- [Table best practices](docs/table-best-practices.md)
- [Feature architecture guide](docs/feature-architecture.md)
- [Table PR checklist template](docs/templates/table-checklist.md)
- [Branch protection setup (step 1)](docs/branch-protection-setup.md)
- [Agents development plan](docs/agents-development-plan.md)
- [Agent handoff template](docs/templates/agent-handoff.md)

## Agent Specs

- [Angular baseline agent](.github/agents/angular.agent.md)
- [Feature agent](.github/agents/feature.agent.md)
- [Quality agent](.github/agents/quality.agent.md)
- [Data access agent](.github/agents/data-access.agent.md)
- [UI agent](.github/agents/ui.agent.md)
- [i18n agent](.github/agents/i18n.agent.md)
- [Architecture agent](.github/agents/architecture.agent.md)

## Governance

- [Code ownership map](.github/CODEOWNERS)
- [Pull request template](.github/pull_request_template.md)
- [Merge severity policy](docs/merge-severity-policy.md)
