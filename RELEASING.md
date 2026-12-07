# Releasing Hustle UI

Hustle uses the same Changesets release model as Forminator UI. Source changes
target `development`; built library files go to `master`, and the showcase goes
to `gh-pages`. This private package is not published to npm.

## One-time repository setup

1. Enable GitHub Actions and allow Actions to create pull requests under
   **Settings → Actions → General**. Organization policies must also allow it.
2. Add an Actions secret named `PAT_TOKEN`, scoped to `wpmudev/hustle-ui` with
   **Contents: read and write**. Use a bot or maintainer token authorized for the
   organization. The deployment workflow uses it to push build branches, assets,
   tags, and GitHub releases, and to trigger the branch-based GitHub Pages build.
3. Ensure branch rules allow that token's owner to push to `master`, `gh-pages`,
   and `release/*`. Keep source review rules on `development`.
4. Keep GitHub Pages configured to serve `gh-pages` from its root.

Preparation uses the built-in `GITHUB_TOKEN` with Contents and Pull requests write
permissions. No npm publishing token is needed. Do not commit tokens to the repo.

## Adding a change

1. Create a working branch from `development`.
2. Make the change and run `npm run changeset`.
3. Select `hustle-ui`, choose patch/minor/major, and write a user-facing summary.
4. Commit the generated `.changeset/*.md` with the change and open a PR against
   `development`. For documentation or tooling changes that need no release, use
   `npm run changeset -- --empty`.

Use a patch for bug fixes, a minor for features, and a major for breaking changes.
Do not edit the package version or release changelog manually. The initial setup
aligns the package version to the already published `v2.1.9` tag; the first patch
release through Changesets will therefore be `2.1.10`.

The HUS-1732 fix is on a separate branch. Add a patch changeset to that branch
before merging it; this automation branch does not include the security fix.

## Preparing and publishing

1. Merging a changeset into `development` creates or updates a draft **Prepare
   Release** PR from `changeset-release/development`.
2. Changesets consumes pending changesets, updates `package.json`, synchronizes
   `package-lock.json`, and generates `CHANGELOG.md` in that PR.
3. Review the version and notes, mark the PR ready, and merge it to release.
4. Deployment checks out that exact merge commit, validates release metadata,
   and builds both the library and showcase. A failed build prevents publishing.
5. It pushes `release/<version>` with source, built `public` files, and the
   normally ignored `dist` directory as an archive of the release.
6. It publishes `dist` to `master` and `public` to `gh-pages`, tags the resulting
   `master` commit as `v<version>`, and creates a GitHub release using that
   version's changelog section.

Deployment checks the merged PR's source branch and repository, rather than its
title. Renaming the release PR does not disable deployment, and ordinary PRs do
not deploy. Jobs are serialized so deployments are not cancelled halfway through.
Nothing deploys simply because this automation PR is merged; the generated
release PR must also be merged.

## Local verification

Use Node.js 22, matching CI:

```sh
npm ci
npm run changeset -- status
npm run build
```

`npm run build` builds assets without pushing anything. `npm run release` builds
and publishes both destinations using your Git credentials; reserve it for
manual recovery. `npm run deploy:hustle` and `npm run deploy:demo` remain available
for publishing one destination. The old `release:patch`, `release:minor`, and
`release:major` commands are replaced by Changesets.

## Recovery

- If preparation fails, fix the cause and rerun **Prepare Release** on
  `development` using its manual workflow trigger.
- If deployment fails, fix credentials or configuration and rerun the failed
  **Deploy & Release** run. It always uses the original release merge commit.
  Existing archive branches are kept on retries.
- Publishing to two branches is not atomic. If the second publish fails, the
  library may already be updated; retry the workflow to complete the showcase
  before a tag or GitHub release is created.
- If the tag exists, a retry checks that its changelog notes match, skips asset
  deployment, and creates the missing GitHub release. An existing GitHub release
  is left intact. Do not manually create release tags during deployment.
- Fix build problems with a new reviewed changeset/release; rerunning an old
  workflow does not include later source changes. Do not move published tags.
