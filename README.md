# Hustle UI Library
For internal use in [WPMU DEV](https://wpmudev.org/) plugins.

## Usage

See our [showcase](https://wpmudev.github.io/hustle-ui/).

## Contributing

Please read through our [contributing guidelines](https://github.com/wpmudev/hustle-ui/blob/development/CONTRIBUTING.md).

## Release

Add a changeset with `npm run changeset` to each change that needs a release.
Merging into `development` creates or updates a draft **Prepare Release** PR.
Review it, mark it ready, and merge it to publish the library and showcase,
create the `release/<version>` build branch, tag `master`, and create a GitHub release.

See [RELEASING.md](RELEASING.md) for repository setup, required credentials,
local checks, and recovery. The release PR generates `CHANGELOG.md`; individual
feature and fix PRs should commit changeset files instead of editing it manually.
