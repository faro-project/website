import { error } from '@sveltejs/kit';
import { loadDownloads } from '$lib/server/download';

export async function load(event) {
	const { releases, failed, ...rest } = await loadDownloads(event);

	const release = releases.find((release) => release.tag === event.params.tag);
	if (!release) {
		if (failed) error(503, 'Could not reach GitHub to look up this release. Try again in a minute.');
		error(404, `There is no release of Faro called ${event.params.tag}`);
	}

	return { ...rest, release, isLatest: release === releases[0] };
}
