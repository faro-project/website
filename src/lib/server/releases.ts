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

export type ReleaseList = {
	releases: Release[];
	/** GitHub couldn't be reached, and there was no earlier answer to fall back on. */
	failed: boolean;
};

// GitHub allows 60 requests an hour without a token, for each IP address.
// Keeping the answer for five minutes uses 12 of them at most.
const FRESH_FOR = 5 * 60 * 1000;
const RETRY_AFTER = 60 * 1000;

let cached: Release[] | null = null;
let checkedAt = 0;
let pending: Promise<Release[]> | null = null;

export function toRelease(release: GitHubRelease): Release {
	const version = release.tag_name.replace(/^v/, '');
	return {
		tag: release.tag_name,
		version,
		url: release.html_url,
		publishedAt: release.published_at,
		// A version like 0.8.0-beta.1 is a pre-release even if nobody ticked the box.
		beta: release.prerelease || version.includes('-'),
		assets: release.assets
			.filter((asset) => !asset.state || asset.state === 'uploaded')
			.map((asset) => ({
				name: asset.name,
				url: asset.browser_download_url,
				size: asset.size,
				sha256: asset.digest?.startsWith('sha256:') ? asset.digest.slice(7) : null,
				...classifyAsset(asset.name)
			}))
	};
}

/** Drafts are never shown: the project's dry-run releases are drafts. */
export function toReleases(releases: GitHubRelease[]): Release[] {
	return releases.filter((release) => !release.draft).map(toRelease);
}

async function fetchReleases(): Promise<Release[]> {
	const response = await fetch(`https://api.github.com/repos/${REPO}/releases?per_page=30`, {
		headers: {
			Accept: 'application/vnd.github+json',
			'X-GitHub-Api-Version': '2022-11-28',
			'User-Agent': 'faro-project-website'
		},
		signal: AbortSignal.timeout(8000)
	});
	if (!response.ok) throw new Error(`GitHub answered ${response.status}`);
	return toReleases(await response.json());
}

/** The published releases of Faro, newest first, pre-releases included. */
export async function getReleases(): Promise<ReleaseList> {
	const age = Date.now() - checkedAt;
	if (cached ? age > FRESH_FOR : age > RETRY_AFTER) {
		pending ??= fetchReleases().finally(() => {
			pending = null;
			checkedAt = Date.now();
		});
		try {
			cached = await pending;
		} catch (error) {
			// Keep serving the last good answer, if there is one.
			console.error('Could not fetch the releases of Faro:', error);
		}
	}
	return { releases: cached ?? [], failed: cached === null };
}
