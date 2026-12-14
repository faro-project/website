<script lang="ts">
	import BetaNotice from '$lib/components/BetaNotice.svelte';
	import ReleaseDownloads from '$lib/components/ReleaseDownloads.svelte';
	import { formatDate } from '$lib/releases';

	let { data } = $props();

	const query = $derived(data.sample ? '?sample' : '');
</script>

<style>
	p {
		margin: 0.5rem 0;
	}

	.small {
		font-size: 0.8rem;
		color: var(--text-gray);
	}

	.sample {
		color: var(--bg-color);
		background-color: var(--text-gray);
		padding: 0.25rem 0.5rem;
		font-size: 0.8rem;
	}
</style>

<svelte:head>
	<title>Download Faro {data.release.version}{data.release.beta ? ' (beta)' : ''}</title>
</svelte:head>

<h1>Faro {data.release.version}</h1>

<BetaNotice />

{#if data.sample}
	<p class="sample">
		Sample data, for working on this page. These releases are made up and the files don't exist.
	</p>
{/if}

<p>
	<span class="small">
		Released {formatDate(data.release.publishedAt)} ·
		<a href={data.release.url}>release notes</a>
	</span>
</p>

{#if !data.isLatest}
	<p>
		This is an older beta. <a href="/download/{query}">Get the latest one</a> unless you need this
		version.
	</p>
{/if}

<ReleaseDownloads release={data.release} guess={data.platform} />

<p><a href="/download/{query}">&larr; All downloads</a></p>
