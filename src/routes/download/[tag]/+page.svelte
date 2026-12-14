<script lang="ts">
	import BetaNotice from '$lib/components/BetaNotice.svelte';
	import DownloadHero from '$lib/components/DownloadHero.svelte';
	import ReleaseDownloads from '$lib/components/ReleaseDownloads.svelte';
	import { formatDate } from '$lib/releases';

	let { data } = $props();

	const query = $derived(data.sample ? '?sample' : '');
</script>

<svelte:head>
	<title>Download Faro {data.release.version}{data.release.beta ? ' (beta)' : ''}</title>
</svelte:head>

<DownloadHero
	title="Faro {data.release.version}"
	tagline="{data.release.development ? 'Development builds, released' : 'Released'} {formatDate(
		data.release.publishedAt
	)}"
	beta={data.release.beta}
/>

<BetaNotice development={data.release.development} />

{#if data.sample}
	<p class="sample">
		Sample data, for working on this page. These releases are made up and the files don't exist.
	</p>
{/if}

<p class="note">
	{#if !data.isLatest}
		This is an older beta. <a href="/download/{query}">Get the latest one</a> unless you need this
		version.
	{/if}
	<a href={data.release.url}>Release notes</a>
</p>

<ReleaseDownloads release={data.release} guess={data.platform} />

<p class="back"><a href="/download/{query}">&larr; All downloads</a></p>

<style>
	p {
		margin: 0.5rem 0;
	}

	.note {
		font-size: 0.85rem;
		color: var(--text-gray);
	}

	.sample {
		padding: 0.4rem 0.75rem;
		border: 1px dashed var(--text-gray);
		border-radius: 8px;
		font-size: 0.75rem;
		color: var(--text-gray);
	}

	.back {
		margin-top: 2rem;
	}
</style>
