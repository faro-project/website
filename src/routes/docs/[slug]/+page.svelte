<script lang="ts">
	let { data } = $props();

	const doc = $derived(data.doc);
</script>

<svelte:head>
	<title>{doc.title} - Faro docs</title>
	<meta name="description" content={doc.description} />
</svelte:head>

<p class="note"><a href="/docs/">All docs</a></p>

<article>
	<h1>{@html doc.heading}</h1>

	{#if doc.contents.length}
		<details>
			<summary>Contents</summary>
			<ul>
				{#each doc.contents as section (section.id)}
					<li><a href="#{section.id}">{@html section.html}</a></li>
				{/each}
			</ul>
		</details>
	{/if}

	{@html doc.html}
</article>

<footer class="note">
	This page follows the development version of Faro. Its text is
	<a href={doc.source}>docs/{doc.file}</a> in Faro's repository; suggest changes to it there.
</footer>

<style>
	.note {
		font-size: 0.75rem;
		color: var(--text-gray);
	}

	footer {
		margin-top: 3rem;
		padding-top: 1rem;
		border-top: 1px solid var(--border);
	}

	details {
		margin: 1.25rem 0;
		padding: 0.6rem 1rem;
		border: 1px solid var(--border);
		border-radius: 12px;
		background-color: var(--surface);
		font-size: 0.8rem;
	}

	summary {
		cursor: pointer;
	}

	details ul {
		margin: 0.6rem 0 0.2rem;
		padding-left: 1.25rem;
	}

	/* The document itself comes as HTML, so its elements need :global. */

	article {
		font-size: 0.85rem;
		line-height: 1.6;
		overflow-wrap: break-word;
	}

	h1 {
		font-size: 1.6rem;
		line-height: 1.3;
	}

	article :global(h2) {
		margin-top: 2.5rem;
		font-size: 1.25rem;
		line-height: 1.3;
	}

	article :global(h3) {
		margin-top: 1.75rem;
		font-size: 1rem;
	}

	article :global(h4) {
		margin-top: 1.5rem;
		font-size: 0.85rem;
	}

	article :global(li + li) {
		margin-top: 0.3rem;
	}

	article :global(hr) {
		margin: 2rem 0;
		border: 0;
		border-top: 1px solid var(--border);
	}

	article :global(blockquote) {
		margin: 1.25rem 0;
		padding: 0.1rem 1rem;
		border-left: 3px solid var(--accent);
		background-color: var(--surface);
	}

	article :global(code) {
		padding: 0.1em 0.3em;
		border-radius: 4px;
		font-family: inherit;
		font-size: 0.9em;
		background-color: var(--surface);
	}

	article :global(blockquote code),
	article :global(th code),
	article :global(td code) {
		background-color: var(--border);
	}

	article :global(pre) {
		padding: 0.8rem 1rem;
		border: 1px solid var(--border);
		border-radius: 8px;
		overflow-x: auto;
		background-color: var(--surface);
	}

	article :global(pre code) {
		padding: 0;
		background: none;
	}

	article :global(.table) {
		margin: 1.25rem 0;
		border: 1px solid var(--border);
		border-radius: 8px;
		overflow-x: auto;
	}

	article :global(table) {
		width: 100%;
		border-collapse: collapse;
		font-size: 0.75rem;
	}

	article :global(th),
	article :global(td) {
		min-width: 6rem;
		padding: 0.5rem 0.75rem;
		text-align: left;
		vertical-align: top;
	}

	/* A long path shouldn't make a table wider than a phone. */
	article :global(td code) {
		overflow-wrap: anywhere;
	}

	article :global(th) {
		background-color: var(--surface);
	}

	article :global(tbody tr) {
		border-top: 1px solid var(--border);
	}
</style>
