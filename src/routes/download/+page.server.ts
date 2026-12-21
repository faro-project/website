import { loadDownloads } from '$lib/server/download';

export async function load({ url }) {
	const { releases, sample } = await loadDownloads(url);
	const [latest = null, ...earlier] = releases;

	return {
		sample,
		latest,
		earlier: earlier.map(({ tag, version, publishedAt, beta, development }) => ({
			tag,
			version,
			publishedAt,
			beta,
			development
		}))
	};
}
