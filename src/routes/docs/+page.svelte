<script lang="ts">
	import { DOC_GROUPS } from '$lib/docs';
	import { DOCS_URL } from '$lib/releases';
</script>

<svelte:head>
	<title>Docs - Faro</title>
</svelte:head>

<h1>Docs</h1>

{#each DOC_GROUPS as group (group.title)}
	<h2>{group.title}</h2>
	<ul>
		{#each group.docs as doc (doc.slug)}
			<li>
				<a href="/docs/{doc.slug}/">{doc.title}</a>
				<p>{doc.description}</p>
			</li>
		{/each}
	</ul>
{/each}

<h2>On GitHub</h2>
<ul>
	<li>
		<a href="{DOCS_URL}/STATUS.md">Status</a>
		<p>What is built, partly built and only planned.</p>
	</li>
	<li>
		<a href="{DOCS_URL}/ARCHITECTURE.md">Architecture</a>
		<p>The full design, the threat model and the roadmap.</p>
	</li>
	<li>
		<a href={DOCS_URL}>All of the documentation</a>
		<p>The beta guide, the protocol, the design of each app, and how to work on Faro.</p>
	</li>
</ul>

<style>
	h2 {
		margin-top: 2rem;
		font-size: 1.1rem;
	}

	ul {
		margin: 0.75rem 0 0;
		padding: 0;
		list-style: none;
	}

	li + li {
		margin-top: 0.9rem;
	}

	p {
		margin: 0.15rem 0 0;
		font-size: 0.8rem;
		color: var(--text-gray);
	}
</style>
