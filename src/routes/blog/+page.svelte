<script lang="ts">
	import LinkRows from '$lib/components/LinkRows.svelte';

	let { data } = $props();
</script>

<svelte:head>
	<title>Blog - Faro</title>
</svelte:head>

<header class="page-head">
	<h1>Blog</h1>
</header>

{#if data.posts.length}
	<LinkRows
		rows={data.posts.map((post) => ({
			href: `/blog/${post.slug}/`,
			title: post.title,
			stamp: post.date
		}))}
	/>
{:else}
	<p class="dashed">No posts found.</p>
{/if}
