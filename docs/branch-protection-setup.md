# Branch Protection Setup (Step 1)

Use this setup before running the first automated workflow task.

## Goal

Prevent direct merges of failing code and require early-audit feedback in every pull request.

## Required GitHub Settings

Go to:

`Repository Settings` -> `Branches` -> `Add branch protection rule`

Apply to branch pattern:

- `main`

Enable these options:

- **Require a pull request before merging**
- **Require approvals**: at least `1`
- **Require status checks to pass before merging**
- **Require branches to be up to date before merging**
- **Do not allow bypassing the above settings** (recommended for team discipline)

## Required Status Checks

Add these exact check names from CI:

- `quick-audit`
- `smoke-e2e`

These checks are produced by `.github/workflows/early-audit.yml`.

## Optional (Recommended)

- **Restrict who can push to matching branches**
- **Require linear history**
- **Require conversation resolution before merging**

## Validation

After setup, open a test PR and confirm:

1. Both checks (`quick-audit`, `smoke-e2e`) appear.
2. Merge is blocked when any required check fails.
3. Merge is allowed only after all required checks pass.
