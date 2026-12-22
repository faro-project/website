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
	<p class="dashed">
		Sample data, for working on this page. These releases are made up and the files don't exist.
	</p>
{/if}

<p class="note">
	Faro has no central service. To use it you need a Faro instance: one you
	<a href="/docs/self-hosting/">host yourself</a>, or one whose operator invited you.
</p>

{#if data.latest}
	<p class="latest">
		<span>
			Latest{data.latest.beta ? ' beta' : ''}: <b>Faro {data.latest.version}</b>
			{#if data.latest.development}<Chip tone="warn">development builds</Chip>{/if}
		</span>
		<span class="stamp">
			{formatDate(data.latest.publishedAt)} ·
			<a href={data.latest.url}>release notes</a>
		</span>
	</p>

	<ReleaseDownloads release={data.latest} />

	{#if data.earlier.length}
		<h2>Earlier betas</h2>
		<div class="card">
			{#each data.earlier as release (release.tag)}
				<a class="earlier" href="/download/{release.tag}/{query}">
					<span class="version">Faro {release.version}</span>
					{#if release.development}
						<Chip tone="warn">development builds</Chip>
					{:else if release.beta}
						<Chip>beta</Chip>
					{/if}
					<span class="stamp date">{formatDate(release.publishedAt)}</span>
					<Icon name="arrow" />
				</a>
			{/each}
		</div>
	{/if}
{:else}
	<div class="card empty">
		<span class="tile"><Icon name="box" size="1.5rem" /></span>
		<h2>No beta to download yet</h2>
		<p>
			Nothing has been released so far. The first beta is being prepared, and it will show up on
			this page once it is published, with a suggested build for your device.
		</p>
		<div class="links">
			<a class="button secondary" href="{DOCS_URL}/STATUS.md"><Icon name="file" /> What is built so far</a>
			<a class="button secondary" href={RELEASES_URL}><Icon name="box" /> Releases on GitHub</a>
			<a class="button secondary" href={REPO_URL}><Icon name="terminal" /> The source code</a>
		</div>
	</div>
{/if}

<style>
	.note {
		margin: 1.25rem 0 0;
		color: var(--muted);
	}

	.latest {
		display: flex;
		flex-wrap: wrap;
		align-items: baseline;
		justify-content: space-between;
		gap: 0.25rem 1rem;
		margin: 2rem 0 0.75rem;
		font-family: var(--mono);
		letter-spacing: -0.02em;
	}

	h2 {
		margin: 2.5rem 0 1rem;
	}

	a.earlier {
		display: flex;
		align-items: center;
		gap: 0.6rem;
		padding: 0.8rem 1.1rem;
		color: var(--muted);
		text-decoration: none;
	}

	a.earlier + a.earlier {
		border-top: 1px solid var(--border);
	}

	a.earlier:hover {
		background: var(--surface-2);
	}

	a.earlier:focus-visible {
		outline-offset: -2px;
	}

	.version {
		font-family: var(--mono);
		font-size: 0.9rem;
		font-weight: 600;
		color: var(--text);
	}

	.date {
		margin-left: auto;
	}

	/* Nothing to download */

	.empty {
		margin-top: 1.5rem;
		padding: 2.25rem 1.25rem 2rem;
		border: 1px dashed var(--border-strong);
		background: none;
		box-shadow: none;
		text-align: center;
	}

	.empty .tile {
		width: 3rem;
		height: 3rem;
		margin: 0 auto;
	}

	.empty h2 {
		margin: 1rem 0 0.4rem;
	}

	.empty p {
		max-width: 34rem;
		margin: 0 auto;
		color: var(--muted);
	}

	.links {
		display: flex;
		flex-wrap: wrap;
		justify-content: center;
		gap: 0.6rem;
		margin-top: 1.4rem;
	}
</style>
