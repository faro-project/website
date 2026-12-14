<script lang="ts">
	import BetaNotice from '$lib/components/BetaNotice.svelte';
	import Chip from '$lib/components/Chip.svelte';
	import DownloadHero from '$lib/components/DownloadHero.svelte';
	import Icon from '$lib/components/Icon.svelte';
	import ReleaseDownloads from '$lib/components/ReleaseDownloads.svelte';
	import { DOCS_URL, RELEASES_URL, REPO_URL, formatDate } from '$lib/releases';

	let { data } = $props();

	const query = $derived(data.sample ? '?sample' : '');
</script>

<svelte:head>
	<title>Download Faro (beta)</title>
</svelte:head>

<DownloadHero
	title="Download Faro"
	tagline="Free, open-source, self-hosted screen accountability."
/>

<BetaNotice development={data.latest?.development} />

{#if data.sample}
	<p class="sample">
		Sample data, for working on this page. These releases are made up and the files don't exist.
	</p>
{/if}

<p class="note">
	Faro has no central service. To use it you need a Faro instance: one you
	<a href="{DOCS_URL}/SELF-HOSTING.md">host yourself</a>, or one whose operator invited you.
</p>

{#if data.latest}
	<p class="latest">
		<span>
			Latest{data.latest.beta ? ' beta' : ''}: <b>Faro {data.latest.version}</b>
			{#if data.latest.development}<Chip tone="warn">development builds</Chip>{/if}
		</span>
		<span class="small">
			{formatDate(data.latest.publishedAt)} ·
			<a href={data.latest.url}>release notes</a>
		</span>
	</p>

	<ReleaseDownloads release={data.latest} guess={data.platform} />

	{#if data.earlier.length}
		<h2>Earlier betas</h2>
		<div class="card">
			{#each data.earlier as release (release.tag)}
				<a class="earlier" href="/download/{release.tag}{query}">
					<span class="version">Faro {release.version}</span>
					{#if release.development}
						<Chip tone="warn">development builds</Chip>
					{:else if release.beta}
						<Chip>beta</Chip>
					{/if}
					<span class="small date">{formatDate(release.publishedAt)}</span>
					<Icon name="arrow" />
				</a>
			{/each}
		</div>
	{/if}
{:else}
	<div class="card empty">
		<div class="ring"><Icon name={data.failed ? 'warning' : 'box'} size="2.2rem" /></div>
		{#if data.failed}
			<h2>Couldn't load the downloads</h2>
			<p>
				This page lists Faro's releases from GitHub, and GitHub didn't answer just now. Try again in
				a minute, or look at the releases there.
			</p>
		{:else}
			<h2>No beta to download yet</h2>
			<p>
				Nothing has been released so far. The first beta is being prepared, and it will show up on
				this page as soon as it is published, with a suggested build for your device.
			</p>
		{/if}
		<div class="links">
			{#if !data.failed}
				<a href="{DOCS_URL}/STATUS.md"><Icon name="file" /> What is built so far</a>
			{/if}
			<a href={RELEASES_URL}><Icon name="box" /> Releases on GitHub</a>
			<a href={REPO_URL}><Icon name="terminal" /> The source code</a>
		</div>
	</div>
{/if}

<style>
	p {
		margin: 0.5rem 0;
	}

	.small {
		font-size: 0.75rem;
		color: var(--text-gray);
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

	.latest {
		display: flex;
		flex-wrap: wrap;
		align-items: baseline;
		justify-content: space-between;
		gap: 0.25rem 1rem;
		margin-top: 1.5rem;
	}

	h2 {
		margin-top: 2.25rem;
	}

	.card {
		margin-top: 1rem;
		border: 1px solid var(--border);
		border-radius: 12px;
		background-color: var(--surface);
		overflow: hidden;
	}

	a.earlier {
		display: flex;
		align-items: center;
		gap: 0.6rem;
		padding: 0.7rem 1rem;
		color: var(--text-gray);
	}

	a.earlier + a.earlier {
		border-top: 1px solid var(--border);
	}

	a.earlier:hover {
		text-decoration: none;
		background-color: rgb(255 255 255 / 0.04);
	}

	.version {
		font-size: 0.85rem;
		color: var(--accent);
	}

	.date {
		margin-left: auto;
	}

	/* Nothing to download */

	.empty {
		padding: 2rem 1.25rem 1.5rem;
		border-style: dashed;
		text-align: center;
	}

	.ring {
		display: grid;
		place-items: center;
		width: 4.5rem;
		height: 4.5rem;
		margin: 0 auto;
		border-radius: 50%;
		color: var(--accent);
		background-color: rgb(241 158 75 / 0.12);
		box-shadow: 0 0 0 0.6rem rgb(241 158 75 / 0.05);
	}

	.empty h2 {
		margin-top: 1.4rem;
		font-size: 1.2rem;
	}

	.empty p {
		max-width: 30rem;
		margin: 0.6rem auto 0;
		font-size: 0.85rem;
		color: var(--text-gray);
	}

	.links {
		display: flex;
		flex-wrap: wrap;
		justify-content: center;
		gap: 0.5rem;
		margin-top: 1.4rem;
	}

	.links a {
		padding: 0.4rem 0.8rem;
		border: 1px solid var(--border);
		border-radius: 999px;
		font-size: 0.75rem;
		background-color: var(--bg-color);
	}

	.links a:hover {
		text-decoration: none;
		border-color: var(--accent);
	}
</style>
