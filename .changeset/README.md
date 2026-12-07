# Changesets

Run `npm run changeset` on your working branch and commit the generated Markdown
file with your change. Choose `patch` for fixes, `minor` for features, and `major`
for breaking changes. Use `npm run changeset -- --empty` for changes that do not
need a release.

Changesets generates the version bump and changelog in a **Prepare Release** PR.
See [the release guide](../RELEASING.md) for setup, deployment, and recovery.
