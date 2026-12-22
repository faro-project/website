<script lang="ts">
	import Icon from '$lib/components/Icon.svelte';

	let { data } = $props();

	const doc = $derived(data.doc);
</script>

<svelte:head>
	<title>{doc.title} - Faro docs</title>
	<meta name="description" content={doc.description} />
</svelte:head>

{#snippet contents()}
	<ul>
		{#each doc.contents as section (section.id)}
			<li><a href="#{section.id}">{@html section.html}</a></li>
		{/each}
	</ul>
{/snippet}

<a class="back" href="/docs/"><Icon name="back" /> All docs</a>

<div class="page">
	<article>
		<h1>{@html doc.heading}</h1>

		{#if doc.contents.length}
			<details>
				<summary>Contents</summary>
				{@render contents()}
			</details>
		{/if}

		<div class="prose">{@html doc.html}</div>

		<footer>
			This page follows the development version of Faro. Its text is
			<a href={doc.source}>docs/{doc.file}</a> in Faro's repository; suggest changes to it there.
		</footer>
	</article>

	<!-- The same list, beside the text where there is room for it. -->
	{#if doc.contents.length}
		<nav aria-label="Contents">
			<span class="eyebrow">Contents</span>
			{@render contents()}
		</nav>
	{/if}
</div>

<style>
	.page {
		display: grid;
		grid-template-columns: minmax(0, 44rem) minmax(0, 1fr);
		gap: 3rem;
	}

	h1 {
		margin-bottom: 1.25rem;
	}

	footer {
		margin-top: 3rem;
		padding-top: 1rem;
		border-top: 1px solid var(--border);
		font-size: 0.85rem;
		color: var(--muted);
	}

	nav {
		position: sticky;
		top: 5rem;
		align-self: start;
		max-height: calc(100vh - 7rem);
		overflow-y: auto;
		padding-left: 1rem;
		border-left: 1px solid var(--border);
	}

	nav ul {
		margin: 0;
		padding: 0;
		list-style: none;
		font-size: 0.82rem;
		line-height: 1.4;
	}

	nav li + li {
		margin-top: 0.5rem;
	}

	nav a {
		color: var(--muted);
		text-decoration: none;
	}

	nav a:hover {
		color: var(--text);
	}

	details {
		display: none;
		margin: 0 0 1.5rem;
		padding: 0.7rem 1rem;
		border: 1px solid var(--border);
		border-radius: var(--radius);
		background: var(--surface);
		font-size: 0.92rem;
	}

	summary {
		font-family: var(--mono);
		font-size: 0.85rem;
		font-weight: 500;
	}

	details ul {
		margin: 0.6rem 0 0.2rem;
	}

	details li + li {
		margin-top: 0.3rem;
	}

	@media (max-width: 900px) {
		.page {
			grid-template-columns: minmax(0, 44rem);
		}

		nav {
			display: none;
		}

		details {
			display: block;
		}
	}
</style>
