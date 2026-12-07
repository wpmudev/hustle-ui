'use strict';

const fs = require( 'node:fs' );
const path = require( 'node:path' );
const { execFileSync, spawnSync } = require( 'node:child_process' );

function releaseNotes( version, changelog ) {

	if ( ! /^\d+\.\d+\.\d+$/.test( version ) ) {
		throw new Error( 'Release version must be a stable semantic version.' );
	}

	const sections = changelog.split( /^## /m ).slice( 1 );
	const section = sections.find( entry => {
		const heading = entry.split( '\n' )[0];
		return heading === version || heading.startsWith( '[' + version + '](' );
	});

	if ( ! section ) {
		throw new Error( 'No changelog section for ' + version );
	}

	const newline = section.indexOf( '\n' );
	const notes = -1 === newline ? '' : section.slice( newline + 1 ).trim();
	if ( ! notes ) {
		throw new Error( 'Release notes must not be empty.' );
	}

	return notes + '\n';
}

if ( require.main === module ) {
	const pkg = require( '../package.json' );
	const lock = require( '../package-lock.json' );
	const notes = releaseNotes( pkg.version, fs.readFileSync( 'CHANGELOG.md', 'utf8' ) );
	if ( lock.version !== pkg.version || lock.packages[''].version !== pkg.version ) {
		throw new Error( 'package.json and package-lock.json versions must match.' );
	}

	const tag = 'v' + pkg.version;
	const exists = 0 === spawnSync( 'git', [ 'rev-parse', '--verify', 'refs/tags/' + tag ], { stdio: 'ignore' }).status;
	if ( exists ) {

		// A retry may finish creating the GitHub Release, but must not republish.
		const publishedChangelog = execFileSync( 'git', [ 'show', tag + ':CHANGELOG.md' ], { encoding: 'utf8' });
		if ( releaseNotes( pkg.version, publishedChangelog ) !== notes ) {
			throw new Error( 'Existing tag has different release notes; refusing to reuse it.' );
		}
	}

	fs.writeFileSync( path.join( process.env.RUNNER_TEMP, 'hustle-release-notes.md' ), notes );
	fs.appendFileSync( process.env.GITHUB_OUTPUT, 'version=' + pkg.version + '\ntag_exists=' + exists + '\n' );
}

module.exports = { releaseNotes };
