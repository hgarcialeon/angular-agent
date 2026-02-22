# Merge Severity Policy

This policy defines which findings block a merge and which findings are allowed as warnings.

## Severity Levels

## Blocker (must fix before merge)

Any of the following blocks merge approval:

- Required CI checks fail:
  - `quick-audit`
  - `smoke-e2e`
- Local hook failures indicating broken baseline quality:
  - `pre-commit` (`audit:typecheck`)
  - `pre-push` (`audit:quick`)
  - `commit-msg` invalid format
- Regressions in critical user paths (search/filter/pagination/navigation).
- New accessibility failures in key flows (focus trapping, missing labels, keyboard blocking, critical contrast issues).
- Missing i18n for newly introduced user-visible strings.
- Security-sensitive mistakes (hardcoded secrets, unsafe credentials, obvious injection vectors).

## Warning (can merge with explicit follow-up)

Allowed only if documented in the PR with owner + due date:

- Non-critical visual polish defects.
- Minor copy inconsistencies not affecting meaning.
- Low-impact refactor opportunities.
- Test improvements that do not affect current correctness.

## Merge Decision Matrix

- **Any Blocker present** -> merge is denied.
- **Only Warnings present** -> merge allowed with follow-up issue linked in PR.
- **No findings** -> merge allowed.

## PR Requirements for Warnings

If warnings are accepted, PR must include:

- Warning description.
- Impact statement.
- Named owner.
- Due date.
- Tracking issue/ticket.

## Escalation Rules

- Repeated warning in 2 consecutive PRs -> escalates to Blocker.
- Warning touching production-critical flow -> reviewer may escalate to Blocker immediately.

## Review Responsibility

- Author: classifies and documents findings.
- Reviewer: confirms classification and merge decision.
- Code owner: resolves disputes on classification.
