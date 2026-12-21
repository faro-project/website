import { error } from '@sveltejs/kit';
import { loadDownloads } from '$lib/server/download';
import { getReleases } from '$lib/server/releases';

/** One page is built for each release. Nothing links to the latest one's, so list them all. */
export async function entries() {
	return (await getReleases()).map((release) => ({ tag: release.tag }));
}

export async function load({ url, params }) {
	const { releases, sample } = await loadDownloads(url);

	const release = releases.find((release) => release.tag === params.tag);
	if (!release) error(404, `There is no release of Faro called ${params.tag}`);

	return { sample, release, isLatest: release === releases[0] };
}
