<script lang="ts">
	import LinkRows from '$lib/components/LinkRows.svelte';
	import { DOC_GROUPS } from '$lib/docs';
	import { DOCS_URL } from '$lib/releases';

	const groups = [
		...DOC_GROUPS.map((group) => ({
			title: group.title,
			rows: group.docs.map((doc) => ({
				href: `/docs/${doc.slug}/`,
				title: doc.title,
				about: doc.description
			}))
		})),
		{
			title: 'On GitHub',
			rows: [
				{
					href: `${DOCS_URL}/STATUS.md`,
					title: 'Status',
					about: 'What is built, partly built and only planned.'
				},
				{
					href: `${DOCS_URL}/ARCHITECTURE.md`,
					title: 'Architecture',
					about: 'The full design, the threat model and the roadmap.'
				},
				{
					href: DOCS_URL,
					title: 'All of the documentation',
					about: 'The beta guide, the protocol, the design of each app, and how to work on Faro.'
				}
			]
		}
	];
</script>

<svelte:head>
	<title>Docs - Faro</title>
</svelte:head>

<header class="page-head">
	<h1>Docs</h1>
</header>

{#each groups as group (group.title)}
	<section>
		<h2>{group.title}</h2>
		<LinkRows rows={group.rows} />
	</section>
{/each}

<style>
	section {
		display: grid;
		grid-template-columns: 14rem 1fr;
		gap: 0.75rem 1.5rem;
	}

	section + section {
		margin-top: 2.25rem;
	}

	h2 {
		margin: 0;
		padding-top: 0.85rem;
		font-size: 1rem;
	}

	@media (max-width: 720px) {
		section {
			grid-template-columns: minmax(0, 1fr);
		}

		h2 {
			padding-top: 0;
		}
	}
</style>
