import { dev } from '$app/environment';
import type { Release } from '$lib/releases';
import { getReleases, toReleases } from './releases';

/**
 * The releases both download pages show. `url` is only read under
 * `npm run dev`: a page being built to a static file has no query string.
 */
export async function loadDownloads(url: URL) {
	// `npm run dev` only: /download/?sample shows made-up releases, and
	// ?sample=empty shows the page with none.
	const mode = dev ? url.searchParams.get('sample') : null;

	let releases: Release[];
	if (mode === 'empty') releases = [];
	else if (mode !== null) releases = toReleases((await import('./sample-releases')).sampleReleases);
	else releases = await getReleases();

	return { releases, sample: mode !== null };
}
