// Made-up releases for working on the download pages before a real one exists.
// Only `npm run dev` can show them, at /download?sample. None of these files
// can be downloaded.
//
// The first has every kind of file the release workflow of faro-project/faro
// can make (the names and sizes are those of a dry run). The second has what a
// signed release is expected to have.

import type { GitHubRelease } from './releases';

function release(version: string, date: string, files: [name: string, size: number][]): GitHubRelease {
	return {
		tag_name: `v${version}`,
		html_url: `https://github.com/faro-project/faro/releases/tag/v${version}`,
		draft: false,
		prerelease: true,
		published_at: `${date}T12:00:00Z`,
		assets: files.map(([name, size], index) => ({
			name,
			size,
			browser_download_url: `https://github.com/faro-project/faro/releases/download/v${version}/${name}`,
			state: 'uploaded',
			digest: `sha256:${String(index).padStart(2, '0').repeat(32)}`
		}))
	};
}

export const sampleReleases: GitHubRelease[] = [
	release('0.8.0-beta.1', '2026-12-14', [
		['Faro-0.8.0-beta.1-android-debug.apk', 186207718],
		['Faro-0.8.0-beta.1-dev-x64.msi', 23515136],
		['Faro-0.8.0-beta.1-dev.pkg', 45550953],
		['Faro-Ally-0.8.0-beta.1-amd64.deb', 17851240],
		['Faro-Ally-0.8.0-beta.1-android-dev.apk', 40238996],
		['Faro-Ally-0.8.0-beta.1-macos-arm64-unsigned.dmg', 15064766],
		['Faro-Ally-0.8.0-beta.1-x64-setup-unsigned.exe', 16100509],
		['Faro-Ally-0.8.0-beta.1-x86_64.rpm', 17855644],
		['faro-server-0.8.0-beta.1-linux-aarch64', 41449064],
		['faro-server-0.8.0-beta.1-linux-aarch64-third-party.txt', 547357],
		['faro-server-0.8.0-beta.1-linux-x86_64', 43528680],
		['faro-server-0.8.0-beta.1-linux-x86_64-third-party.txt', 547357],
		['SHA256SUMS', 1358],
		['SHA256SUMS-ally-linux', 199]
	]),
	release('0.7.5-beta.1', '2026-12-13', [
		['Faro-0.7.5-beta.1.pkg', 45127331],
		['Faro-0.7.5-beta.1-x64.msi', 23302144],
		['faro-server-0.7.5-beta.1-linux-aarch64', 41320112],
		['faro-server-0.7.5-beta.1-linux-aarch64-third-party.txt', 546102],
		['faro-server-0.7.5-beta.1-linux-x86_64', 43401896],
		['faro-server-0.7.5-beta.1-linux-x86_64-third-party.txt', 546102],
		['SHA256SUMS', 742]
	])
];
