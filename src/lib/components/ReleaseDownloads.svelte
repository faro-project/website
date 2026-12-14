<script lang="ts">
	import { onMount } from 'svelte';
	import {
		DOCS_URL,
		OS_NAMES,
		describeAsset,
		describePlatform,
		formatSize,
		refinePlatform,
		runsOn,
		type Asset,
		type OS,
		type Platform,
		type Release
	} from '$lib/releases';

	/** `guess` is what the server made of the User-Agent header. */
	let { release, guess }: { release: Release; guess: Platform } = $props();

	// The browser knows more than the header says: ask it once the page is up.
	let refined = $state<Platform | null>(null);
	let picked = $state<OS | null>(null);

	onMount(async () => {
		refined = await refinePlatform(guess);
	});

	const detected = $derived(refined ?? guess);
	const overridden = $derived(picked !== null && picked !== detected.os);
	const platform = $derived<Platform>(overridden ? { os: picked, arch: null } : detected);

	const mine = $derived(release.assets.filter((asset) => runsOn(asset, platform)));
	const faro = $derived(mine.filter((asset) => asset.kind === 'faro'));
	const ally = $derived(mine.filter((asset) => asset.kind === 'ally'));
	const server = $derived(mine.filter((asset) => asset.kind === 'server'));

	/** Why there is no Faro to offer this device. */
	const missing = $derived.by(() => {
		const { os, arch } = platform;
		if (!os || faro.length) return null;
		if (os === 'ios') {
			return "The iPhone and iPad app isn't a file you can download. It will be installed through Apple's TestFlight, which isn't open yet.";
		}
		if (os === 'linux') return 'There is no Faro app for Linux yet.';
		if (
			os === 'windows' &&
			arch === 'arm64' &&
			release.assets.some((asset) => asset.kind === 'faro' && asset.os === 'windows')
		) {
			return 'Faro for Windows only runs on x64 PCs for now, not on Windows on ARM.';
		}
		return `This release has no build of Faro for ${OS_NAMES[os]}.`;
	});

	const requires: Partial<Record<OS, string>> = {
		macos: 'needs macOS 13 or later',
		windows: 'needs Windows 10 (22H2) or Windows 11',
		android: 'needs Android 11 or later'
	};

	const groups = [
		{
			kind: 'faro',
			title: 'Faro',
			about: 'The app itself. Install it on your own computer or phone, then enroll it in a Faro instance.',
			guide: { label: 'Member guide', href: `${DOCS_URL}/MEMBER-GUIDE.md` }
		},
		{
			kind: 'ally',
			title: 'Faro Ally',
			about: 'An app for allies, for reading the reports and alerts they are sent.',
			guide: { label: 'Ally guide', href: `${DOCS_URL}/ALLY-GUIDE.md` }
		},
		{
			kind: 'server',
			title: 'Faro server',
			about: 'A Faro instance, which the apps connect to. For whoever hosts one.',
			guide: { label: 'Self-hosting guide', href: `${DOCS_URL}/SELF-HOSTING.md` }
		}
	] as const;

	const extras = $derived(
		release.assets.filter((asset) => asset.kind === 'checksums' || asset.kind === 'other')
	);
	const hashed = $derived(
		release.assets.filter((asset) => asset.sha256 && asset.kind !== 'checksums')
	);
</script>

<style>
	h2 {
		margin-top: 2rem;
	}

	p {
		margin: 0.5rem 0;
	}

	.small,
	.about {
		font-size: 0.8rem;
		color: var(--text-gray);
	}

	.download {
		margin: 1rem 0;
	}

	a.button {
		display: inline-block;
		padding: 0.6rem 1rem;
		background-color: var(--accent);
		color: var(--bg-color);
		font-weight: bold;
	}

	a.button:hover {
		text-decoration: none;
		filter: brightness(1.12);
	}

	a.button:focus-visible,
	button:focus-visible {
		outline: 2px solid var(--text-color);
		outline-offset: 2px;
	}

	.also {
		font-size: 0.85rem;
	}

	.dev {
		color: var(--accent);
	}

	.picker {
		margin-top: 1rem;
	}

	button {
		font: inherit;
		color: var(--accent);
		background: none;
		border: none;
		padding: 0;
		margin-right: 0.6rem;
		cursor: pointer;
	}

	button:hover {
		text-decoration: underline;
	}

	button.current {
		color: var(--text-color);
		font-weight: bold;
		cursor: default;
		text-decoration: none;
	}

	ul {
		list-style: none;
		padding: 0;
		margin: 0.5rem 0 0;
	}

	li {
		padding: 0.4rem 0 0.4rem 0.75rem;
		border-left: 0.2rem solid transparent;
		overflow-wrap: anywhere;
	}

	li.mine {
		border-left-color: var(--accent);
	}

	.line {
		display: flex;
		gap: 1rem;
		justify-content: space-between;
		align-items: baseline;
		font-size: 0.85rem;
	}

	.size {
		flex: none;
		color: var(--text-gray);
		font-size: 0.8rem;
	}

	details {
		margin-top: 0.75rem;
		font-size: 0.8rem;
	}

	summary {
		cursor: pointer;
		color: var(--accent);
	}

	pre {
		font-family: inherit;
		font-size: 0.6rem;
		color: var(--text-gray);
		overflow-x: auto;
		padding-bottom: 0.5rem;
	}
</style>

{#snippet tag(asset: Asset)}
	{#if asset.dev}<span class="dev">unsigned development build, for testing only</span>{/if}
{/snippet}

{#snippet row(asset: Asset)}
	<li class:mine={runsOn(asset, platform)}>
		<div class="line">
			<a href={asset.url}>{asset.name}</a>
			<span class="size">{formatSize(asset.size)}</span>
		</div>
		{#if asset.os}
			<div class="about">
				{describeAsset(asset)}{#if asset.dev}{' · '}{@render tag(asset)}{/if}
			</div>
		{/if}
	</li>
{/snippet}

<section>
	<h2>For this device</h2>

	{#if platform.os}
		<p class="small">
			{overridden ? 'Showing' : 'Detected'}: <b>{describePlatform(platform)}</b>
		</p>

		{#each faro as asset (asset.name)}
			<div class="download">
				<a class="button" href={asset.url}>
					Download Faro {release.version} for {OS_NAMES[platform.os]}
				</a>
				<p class="small">
					{asset.name} · {formatSize(asset.size)}{#if requires[platform.os]}{' · '}{requires[
							platform.os
						]}{/if}
					{#if asset.dev}<br />{@render tag(asset)}{/if}
				</p>
			</div>
		{/each}

		{#if missing}
			<p>{missing}</p>
		{/if}

		{#each ally as asset (asset.name)}
			<p class="also">
				Here as an ally? Faro Ally for {OS_NAMES[platform.os]}:
				<a href={asset.url}>{asset.name}</a>
				<span class="small">
					({formatSize(asset.size)}{#if asset.arch && platform.os === 'macos'}, {asset.arch ===
						'arm64'
							? 'Apple Silicon only'
							: 'Intel only'}{/if}){#if asset.dev}{' '}{@render tag(asset)}{/if}
				</span>
			</p>
		{/each}

		{#each server as asset (asset.name)}
			<p class="also">
				Hosting an instance? Faro server:
				<a href={asset.url}>{asset.name}</a>
				<span class="small">({describeAsset(asset)}, {formatSize(asset.size)})</span>
			</p>
		{/each}
	{:else}
		<p>Couldn't tell what kind of device this is.</p>
	{/if}

	<!-- Needs JavaScript, so it only appears once the page is running. -->
	{#if refined}
		<p class="small picker">
			{platform.os ? 'Looking for another device?' : 'Choose one:'}
			<br />
			{#each Object.entries(OS_NAMES) as [os, name] (os)}
				<button
					type="button"
					class:current={platform.os === os}
					aria-pressed={platform.os === os}
					onclick={() => (picked = os as OS)}
				>
					{name}
				</button>
			{/each}
		</p>
	{/if}
</section>

<section>
	<h2>Everything in {release.version}</h2>

	{#each groups as group (group.kind)}
		{@const assets = release.assets.filter((asset) => asset.kind === group.kind)}
		{#if assets.length}
			<h3>{group.title}</h3>
			<p class="about">
				{group.about}
				<a href={group.guide.href}>{group.guide.label}</a>
			</p>
			<ul>
				{#each assets as asset (asset.name)}
					{@render row(asset)}
				{/each}
			</ul>
		{/if}
	{/each}

	{#if extras.length || hashed.length}
		<h3>Checksums and other files</h3>
		<ul>
			{#each extras as asset (asset.name)}
				{@render row(asset)}
			{/each}
		</ul>
		{#if hashed.length}
			<details>
				<summary>SHA-256 of each file</summary>
				<pre>{hashed.map((asset) => `${asset.sha256}  ${asset.name}`).join('\n')}</pre>
			</details>
		{/if}
	{/if}
</section>
