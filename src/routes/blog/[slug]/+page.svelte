<script lang="ts">
	import Icon from '$lib/components/Icon.svelte';

	let { data } = $props();

	const Content = $derived(data.content);
</script>

<svelte:head>
	<title>{data.meta.title} - Faro blog</title>
</svelte:head>

<a class="back" href="/blog/"><Icon name="back" /> Blog</a>

<article>
	<header>
		<h1>{data.meta.title}</h1>
		<p class="stamp">
			<time>{data.meta.date}</time>
			{#if data.meta.authors}· {data.meta.authors.join(', ')}{/if}
			{#if data.meta.revised}· revised <time>{data.meta.revised}</time>{/if}
		</p>
	</header>

	<div class="prose">
		<Content />
	</div>
</article>

<style>
	article {
		max-width: 44rem;
	}

	header {
		margin-bottom: 1.75rem;
		padding-bottom: 1.25rem;
		border-bottom: 1px solid var(--border);
	}

	h1 {
		margin-bottom: 0.4rem;
	}

	header p {
		margin: 0;
	}
</style>
