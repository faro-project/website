<script lang="ts">
	import BetaNotice from '$lib/components/BetaNotice.svelte';
	import DownloadHero from '$lib/components/DownloadHero.svelte';
	import Icon from '$lib/components/Icon.svelte';
	import ReleaseDownloads from '$lib/components/ReleaseDownloads.svelte';
	import { formatDate } from '$lib/releases';

	let { data } = $props();

	const query = $derived(data.sample ? '?sample' : '');
</script>

<svelte:head>
	<title>Download Faro {data.release.version}{data.release.beta ? ' (beta)' : ''}</title>
</svelte:head>

<a class="back" href="/download/{query}"><Icon name="back" /> All downloads</a>

<DownloadHero
	title="Faro {data.release.version}"
	tagline="{data.release.development ? 'Development builds, released' : 'Released'} {formatDate(
		data.release.publishedAt
	)}"
	beta={data.release.beta}
/>

<BetaNotice development={data.release.development} />

{#if data.sample}
	<p class="dashed">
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

<ReleaseDownloads release={data.release} />

<style>
	.note {
		margin: 1.25rem 0;
		color: var(--muted);
	}
</style>
