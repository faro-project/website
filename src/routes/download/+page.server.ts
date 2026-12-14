import { loadDownloads } from '$lib/server/download';

export async function load(event) {
	const { releases, ...rest } = await loadDownloads(event);
	const [latest = null, ...earlier] = releases;

	return {
		...rest,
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
