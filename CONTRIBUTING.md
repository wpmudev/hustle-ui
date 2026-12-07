# Contributing Guidelines

## Important

1. Do not commit on `master` or `development` or `gh-pages` branches.
2. Branch `development` is where our base code resides and will allow us to beta test.
3. Branch `master` is where we can find **Hustle UI Library** compiled assets. You should never push directly to this branch.
4. Branch `gh-pages` contains only public files that handle demo site. You should never push directly to this branch.

## Workflow

1. Create a new branch from `development` branch using a descriptive name, for example:
	* `new/modal-box` for new features.
	* `enhance/modal-box` for improvements.
	* `fix/modal-box` for bugfixing.
2. Make your commits and push to the new branch you created.
3. Run `npm run changeset` and commit the generated file describing the change and version bump. Use `npm run changeset -- --empty` when no release is needed.
4. File the new pull request against `development` branch.
5. Assign someone to review your code.
6. Once the PR is approved, the assigned reviewer will merge your changes in `development` branch.
7. Delete your branch locally and make sure it does not exist remote.

**Remember:** It is a good idea to create a Pull Request as soon as possible so everybody knows what's going on with the project on GitHub.

## Command Line

1. Install node. It's recommended to install `nvm` to switch between node versions.
2. Execute `npm install` in root project folder to install all necessary packages.
3. Execute `npm run start` to watch css and js changes. The demo file will then automatically be served up by [Browsersync](https://browsersync.io/). All changes made will automatically be watched and the page live reloaded when changes are made.

## Updating Hustle UI Library

Releases use Changesets and GitHub Actions. Add a changeset to your working branch,
then open a PR against `development`. Review and merge the generated **Prepare
Release** PR when ready to deploy. Do not bump versions or create release tags by hand.

See [RELEASING.md](RELEASING.md) for the full workflow and one-time repository setup.
