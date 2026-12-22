<script lang="ts">
	import { page } from '$app/state';
	import Lighthouse from '$lib/components/Lighthouse.svelte';

	const missing = $derived(page.status === 404);
</script>

<svelte:head>
	<title>{missing ? 'Page not found' : 'Something went wrong'} - Faro</title>
</svelte:head>

<div class="lost">
	<Lighthouse size="7rem" />
	<h1>{missing ? "There's no page here" : 'Something went wrong'}</h1>
	<p>
		{missing
			? 'The address may be mistyped, or the page may have moved.'
			: 'This page could not be shown. Try loading it again.'}
	</p>
	<a class="button secondary" href="/">Go to the home page</a>
</div>

<style>
	.lost {
		display: flex;
		flex-direction: column;
		align-items: center;
		padding: 3rem 0;
		text-align: center;
	}

	.lost > :not(:first-child) {
		position: relative;
	}

	h1 {
		margin-top: 2rem;
	}

	p {
		margin-bottom: 1.5rem;
		color: var(--muted);
	}
</style>
