<script lang="ts">
	import BetaNotice from '$lib/components/BetaNotice.svelte';
	import ReleaseDownloads from '$lib/components/ReleaseDownloads.svelte';
	import { DOCS_URL, RELEASES_URL, REPO_URL, formatDate } from '$lib/releases';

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

	h2 {
		margin-top: 2rem;
	}

	ul {
		padding-left: 1.25rem;
	}

	li {
		margin: 0.25rem 0;
	}
</style>

<svelte:head>
	<title>Download Faro (beta)</title>
</svelte:head>

<h1>Download Faro</h1>

<BetaNotice />

{#if data.sample}
	<p class="sample">
		Sample data, for working on this page. These releases are made up and the files don't exist.
	</p>
{/if}

<p>
	Faro has no central service. To use it you need a Faro instance: one you
	<a href="{DOCS_URL}/SELF-HOSTING.md">host yourself</a>, or one whose operator invited you.
</p>

{#if data.latest}
	<p>
		Latest{data.latest.beta ? ' beta' : ''}: <b>Faro {data.latest.version}</b>
		<span class="small">
			· {formatDate(data.latest.publishedAt)} ·
			<a href={data.latest.url}>release notes</a>
		</span>
	</p>

	<ReleaseDownloads release={data.latest} guess={data.platform} />

	{#if data.earlier.length}
		<h2>Earlier betas</h2>
		<ul>
			{#each data.earlier as release (release.tag)}
				<li>
					<a href="/download/{release.tag}{query}">Faro {release.version}</a>
					<span class="small">· {formatDate(release.publishedAt)}</span>
				</li>
			{/each}
		</ul>
	{/if}
{:else if data.failed}
	<h2>Couldn't load the downloads</h2>
	<p>
		This page lists Faro's releases from GitHub, and GitHub didn't answer just now. Try again in a
		minute, or look at the <a href={RELEASES_URL}>releases on GitHub</a>.
	</p>
{:else}
	<h2>No beta to download yet</h2>
	<p>
		Nothing has been released so far. The first beta is being prepared, and it will show up on this
		page as soon as it is published, with a suggested build for your device.
	</p>
	<p>Until then:</p>
	<ul>
		<li><a href="{DOCS_URL}/STATUS.md">What is built so far</a></li>
		<li><a href={RELEASES_URL}>Releases on GitHub</a></li>
		<li><a href={REPO_URL}>The source code</a></li>
	</ul>
{/if}
