import { dev } from '$app/environment';
import type { RequestEvent } from '@sveltejs/kit';
import { platformFromUserAgent } from '$lib/releases';
import { getReleases, toReleases } from './releases';

/** What both download pages load: the releases and a guess at the visitor's platform. */
export async function loadDownloads({ request, url }: RequestEvent) {
	// `npm run dev` only: /download?sample shows made-up releases.
	const sample = dev && url.searchParams.has('sample');

	const list = sample
		? { releases: toReleases((await import('./sample-releases')).sampleReleases), failed: false }
		: await getReleases();

	return {
		...list,
		sample,
		platform: platformFromUserAgent(
			request.headers.get('user-agent') ?? '',
			request.headers.get('sec-ch-ua-platform') ?? ''
		)
	};
}
