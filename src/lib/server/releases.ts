import { REPO, classifyAsset, type Release } from '$lib/releases';

/** The parts of GitHub's release object that the site reads. */
export type GitHubRelease = {
	tag_name: string;
	html_url: string;
	draft: boolean;
	prerelease: boolean;
	published_at: string | null;
	assets: {
		name: string;
		size: number;
		browser_download_url: string;
		state?: string;
		digest?: string | null;
	}[];
};

// One fetch serves a whole build. `npm run dev` asks again after five minutes.
const FRESH_FOR = 5 * 60 * 1000;

let pending: Promise<Release[]> | null = null;
let askedAt = 0;

export function toRelease(release: GitHubRelease): Release {
	// The tag is v0.8.0-beta.1 for a release, and dry-run-0.8.0-beta.1-<run id>
	// for development builds.
	const tag = release.tag_name;
	const version = tag.match(/\d+\.\d+\.\d+(?:-[a-z]+(?:\.\d+)?)?/i)?.[0] ?? tag.replace(/^v/, '');

	const assets = release.assets
		.filter((asset) => !asset.state || asset.state === 'uploaded')
		.map((asset) => ({
			name: asset.name,
			url: asset.browser_download_url,
			size: asset.size,
			sha256: asset.digest?.startsWith('sha256:') ? asset.digest.slice(7) : null,
			...classifyAsset(asset.name)
		}));

	const apps = assets.filter((asset) => asset.kind === 'faro' || asset.kind === 'ally');
	const clients = apps.filter((asset) => asset.kind === 'faro');
	const development =
		tag.startsWith('dry-run-') || (clients.length > 0 && clients.every((asset) => asset.dev));
	// Every app in a set of development builds is one, whatever its file name says.
	if (development) for (const asset of apps) asset.dev = true;

	return {
		tag,
		version,
		url: release.html_url,
		publishedAt: release.published_at,
		// A version like 0.8.0-beta.1 is a pre-release even if nobody ticked the box.
		beta: release.prerelease || version.includes('-'),
		development,
		assets
	};
}

/** Drafts are never shown: only the project's maintainers can download from one. */
export function toReleases(releases: GitHubRelease[]): Release[] {
	return releases.filter((release) => !release.draft).map(toRelease);
}

async function fetchReleases(): Promise<Release[]> {
	// A token isn't needed, but GitHub allows only 60 requests an hour without
	// one for each IP address, and a build on GitHub Actions shares its address
	// with many others. The deploy workflow passes its own token.
	const token = process.env.GITHUB_TOKEN;

	const all: GitHubRelease[] = [];
	for (let page = 1; ; page++) {
		const response = await fetch(
			`https://api.github.com/repos/${REPO}/releases?per_page=100&page=${page}`,
			{
				headers: {
					Accept: 'application/vnd.github+json',
					'X-GitHub-Api-Version': '2022-11-28',
					'User-Agent': 'faro-project-website',
					...(token ? { Authorization: `Bearer ${token}` } : {})
				},
				signal: AbortSignal.timeout(15000)
			}
		);
		if (!response.ok) {
			throw new Error(`Could not list the releases of ${REPO}: GitHub answered ${response.status}`);
		}
		const batch: GitHubRelease[] = await response.json();
		all.push(...batch);
		if (batch.length < 100) break;
	}
	return toReleases(all);
}

/**
 * The published releases of Faro, newest first, pre-releases included.
 *
 * The site is static, so this runs while it is being built: the download
 * pages show the releases as they were then. It throws if GitHub can't be
 * reached, which fails the build. That is on purpose: the site that is
 * already published stays up, where a page saying "no downloads" would
 * replace it.
 */
export function getReleases(): Promise<Release[]> {
	if (!pending || Date.now() - askedAt > FRESH_FOR) {
		askedAt = Date.now();
		pending = fetchReleases().catch((error) => {
			pending = null;
			throw error;
		});
	}
	return pending;
}
