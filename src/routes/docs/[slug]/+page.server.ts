import { error } from '@sveltejs/kit';
import { DOCS } from '$lib/docs';
import { getDocs } from '$lib/server/docs';

export function entries() {
	return DOCS.map((doc) => ({ slug: doc.slug }));
}

export async function load({ params }) {
	const doc = (await getDocs()).find((doc) => doc.slug === params.slug);
	if (!doc) error(404, `There is no document called ${params.slug}`);

	return { doc };
}
