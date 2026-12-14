import { dev } from '$app/environment';
import type { RequestEvent } from '@sveltejs/kit';
import { platformFromUserAgent } from '$lib/releases';
import { getReleases, toReleases } from './releases';

/** What both download pages load: the releases and a guess at the visitor's platform. */
export async function loadDownloads({ request, url }: RequestEvent) {
	// `npm run dev` only: /download?sample shows made-up releases, ?sample=empty
	// shows the page with none, and ?sample=failed with GitHub unreachable.
	const mode = dev ? url.searchParams.get('sample') : null;
	const sample = mode !== null;

	let list;
	if (mode === 'empty' || mode === 'failed') {
		list = { releases: [], failed: mode === 'failed' };
	} else if (sample) {
		list = { releases: toReleases((await import('./sample-releases')).sampleReleases), failed: false };
	} else {
		list = await getReleases();
	}

	return {
		...list,
		sample,
		platform: platformFromUserAgent(
			request.headers.get('user-agent') ?? '',
			request.headers.get('sec-ch-ua-platform') ?? ''
		)
	};
}
