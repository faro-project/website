<script lang="ts">
	import { onMount } from 'svelte';
	import icon from '$lib/assets/faro-icon.svg';
	import {
		DOCS_URL,
		OS_NAMES,
		OS_SHORT_NAMES,
		assetTraits,
		describePlatform,
		detectPlatform,
		formatSize,
		runsOn,
		type Asset,
		type OS,
		type Platform,
		type Release
	} from '$lib/releases';
	import Chip from './Chip.svelte';
	import Icon, { type IconName } from './Icon.svelte';

	let { release }: { release: Release } = $props();

	// The page is a static file, the same for everyone, so only the browser can
	// say what device this is. Until it has, `detected` is null.
	let detected = $state<Platform | null>(null);
	let picked = $state<OS | null>(null);

	onMount(async () => {
		detected = await detectPlatform();
	});

	const ready = $derived(detected !== null || picked !== null);
	const overridden = $derived(picked !== null && picked !== detected?.os);
	const platform = $derived<Platform>(
		overridden ? { os: picked, arch: null } : (detected ?? { os: null, arch: null })
	);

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

	const osIcons: Record<OS, IconName> = {
		macos: 'laptop',
		windows: 'window',
		linux: 'terminal',
		android: 'phone',
		ios: 'tablet'
	};

	const requires: Partial<Record<OS, string>> = {
		macos: 'needs macOS 13 or later',
		windows: 'needs Windows 10 (22H2) or Windows 11',
		android: 'needs Android 11 or later'
	};

	const groups = [
		{
			kind: 'faro',
			icon: null,
			title: 'Faro',
			about: 'The app itself. Install it on your own computer or phone, then enroll it in a Faro instance.',
			guide: { label: 'Member guide', href: `${DOCS_URL}/MEMBER-GUIDE.md` }
		},
		{
			kind: 'ally',
			icon: 'people',
			title: 'Faro Ally',
			about: 'An app for allies, for reading the reports and alerts they are sent.',
			guide: { label: 'Ally guide', href: `${DOCS_URL}/ALLY-GUIDE.md` }
		},
		{
			kind: 'server',
			icon: 'server',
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

	function assetIcon(asset: Asset): IconName {
		if (asset.kind === 'server') return 'server';
		if (asset.os) return osIcons[asset.os];
		return asset.kind === 'checksums' ? 'shield' : 'file';
	}
</script>

<!-- One file. `lead` says who it is for, where the heading above doesn't. -->
{#snippet row(asset: Asset, lead: string | null, highlight: boolean)}
	<a class="row" class:mine={highlight} href={asset.url}>
		<span class="row-icon"><Icon name={assetIcon(asset)} /></span>
		<span class="row-main">
			{#if lead}<span class="lead">{lead}</span>{/if}
			<span class="name">{asset.name}</span>
			{#if asset.os}
				<span class="chips">
					{#each assetTraits(asset) as trait (trait)}
						<Chip>{trait}</Chip>
					{/each}
					{#if asset.dev}<Chip tone="warn">dev build · testing only</Chip>{/if}
				</span>
			{/if}
		</span>
		<span class="stamp size">{formatSize(asset.size)}</span>
		<span class="get"><Icon name="download" /></span>
	</a>
{/snippet}

<section class="card device">
	<div class="tabs" role="group" aria-label="Choose a device">
		{#each Object.entries(OS_SHORT_NAMES) as [os, name] (os)}
			<button
				type="button"
				class:current={platform.os === os}
				aria-pressed={platform.os === os}
				aria-label={OS_NAMES[os as OS]}
				onclick={() => (picked = os as OS)}
			>
				<Icon name={osIcons[os as OS]} size="1.3rem" />
				<span>{name}</span>
			</button>
		{/each}
	</div>

	<div class="body">
		{#if !ready}
			<!-- What the static file holds, until the browser has said what device
			     this is. That takes a moment, so only people without JavaScript
			     read the note. -->
			<div class="waiting">
				<noscript>
					<p>
						This page suggests a build for your device when JavaScript is on. Without it, find your
						device's file in the list below.
					</p>
				</noscript>
			</div>
		{:else}
			<div class="who">
				<div class="tile">
					<Icon name={platform.os ? osIcons[platform.os] : 'question'} size="1.6rem" />
				</div>
				<div>
					<div class="eyebrow">{overridden ? 'Showing' : 'This device'}</div>
					<h2>{platform.os ? describePlatform(platform) : 'Not sure what this is'}</h2>
				</div>
			</div>

			{#if !platform.os}
				<p>Couldn't tell what kind of device this is. Choose one above.</p>
			{/if}

			{#each faro as asset (asset.name)}
				<div class="download">
					<a class="button primary" href={asset.url}>
						<Icon name="download" size="1.3rem" />
						<span>Download Faro {release.version}</span>
					</a>
					<p class="small">
						{asset.name} · {formatSize(asset.size)}{#if platform.os && requires[platform.os]}{' · '}{requires[
								platform.os
							]}{/if}
					</p>
					{#if asset.dev}
						<p class="small dev">
							<Icon name="warning" /> Unsigned development build, for testing only.
						</p>
					{/if}
				</div>
			{/each}

			{#if missing}
				<p class="missing dashed">{missing}</p>
			{/if}

			{#if ally.length || server.length}
				<div class="also">
					{#each ally as asset (asset.name)}
						{@render row(asset, 'Here as an ally? Faro Ally', false)}
					{/each}
					{#each server as asset (asset.name)}
						{@render row(asset, 'Hosting an instance? Faro server', false)}
					{/each}
				</div>
			{/if}
		{/if}
	</div>
</section>

<section>
	<h2 class="heading">Everything in {release.version}</h2>

	{#each groups as group (group.kind)}
		{@const assets = release.assets.filter((asset) => asset.kind === group.kind)}
		{#if assets.length}
			<div class="card">
				<div class="head">
					<div class="tile">
						{#if group.icon}
							<Icon name={group.icon} size="1.5rem" />
						{:else}
							<img src={icon} alt="" width="30" height="30" />
						{/if}
					</div>
					<div>
						<h3>{group.title}</h3>
						<p class="small">
							{group.about}
							<a href={group.guide.href}>{group.guide.label}&nbsp;&rarr;</a>
						</p>
					</div>
				</div>
				{#each assets as asset (asset.name)}
					{@render row(asset, null, runsOn(asset, platform))}
				{/each}
			</div>
		{/if}
	{/each}

	{#if extras.length || hashed.length}
		<div class="card">
			<div class="head">
				<div class="tile"><Icon name="shield" size="1.5rem" /></div>
				<div>
					<h3>Checksums and other files</h3>
					<p class="small">For checking a download, and the licence notices that go with the server.</p>
				</div>
			</div>
			{#each extras as asset (asset.name)}
				{@render row(asset, null, false)}
			{/each}
			{#if hashed.length}
				<details>
					<summary>SHA-256 of each file</summary>
					<pre>{hashed.map((asset) => `${asset.sha256}  ${asset.name}`).join('\n')}</pre>
				</details>
			{/if}
		</div>
	{/if}
</section>

<style>
	.heading {
		margin: 2.5rem 0 1rem;
	}

	p {
		margin: 0.5rem 0;
	}

	.small {
		font-size: 0.88rem;
		color: var(--muted);
	}

	.small a {
		white-space: nowrap;
	}

	.tile img {
		width: 1.5rem;
		height: auto;
	}

	/* The device card */

	.device {
		border-top: 2px solid var(--brand);
	}

	.tabs {
		display: grid;
		grid-template-columns: repeat(5, 1fr);
		border-bottom: 1px solid var(--border);
		background: var(--surface-2);
	}

	button {
		position: relative;
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 0.3rem;
		padding: 0.75rem 0.5rem 0.65rem;
		border: none;
		background: none;
		font-family: var(--mono);
		font-size: 0.78rem;
		font-weight: 500;
		color: var(--muted);
		cursor: pointer;
		touch-action: manipulation;
		transition:
			color var(--dur-1),
			background-color var(--dur-1);
	}

	button + button {
		border-left: 1px solid var(--border);
	}

	button:hover {
		color: var(--text);
	}

	/* The chosen tab is one surface with what is under it. */
	button.current {
		color: var(--accent);
		background: var(--surface);
		box-shadow: 0 1px 0 var(--surface);
		cursor: default;
	}

	button:focus-visible,
	a.row:focus-visible {
		outline-offset: -3px;
	}

	.body {
		padding: 1.35rem 1.1rem 1.1rem;
	}

	.waiting {
		min-height: 10rem;
	}

	.who {
		display: flex;
		align-items: center;
		gap: 0.9rem;
	}

	.who .tile {
		width: 3.25rem;
		height: 3.25rem;
	}

	.eyebrow {
		margin: 0;
	}

	.who h2 {
		margin: 0;
		font-size: 1.2rem;
	}

	.download {
		margin-top: 1.25rem;
	}

	a.button {
		min-height: 3rem;
		padding-inline: 1.5rem;
		font-size: 0.95rem;
	}

	.download .small {
		overflow-wrap: anywhere;
	}

	.small.dev {
		color: var(--warn);
	}

	.missing {
		margin: 1.25rem 0 0;
	}

	.also {
		margin: 1.35rem -1.1rem -1.1rem;
		border-top: 1px solid var(--border);
	}

	/* The file lists */

	.head {
		display: flex;
		gap: 0.9rem;
		padding: 1rem 1.1rem;
	}

	h3 {
		margin: 0;
		font-size: 1rem;
	}

	.head p {
		margin: 0.1rem 0 0;
	}

	a.row {
		display: flex;
		align-items: center;
		gap: 0.8rem;
		padding: 0.7rem 1.1rem;
		border-top: 1px solid var(--border);
		color: var(--text);
		text-decoration: none;
		transition: background-color var(--dur-1);
	}

	.also a.row:first-child {
		border-top: none;
	}

	/* The files for this device. */
	a.row.mine {
		background: var(--accent-soft);
		box-shadow: inset 2px 0 0 var(--brand);
	}

	.row-icon,
	.get {
		flex: none;
		color: var(--muted);
	}

	.row-main {
		flex: 1;
		min-width: 0;
		display: flex;
		flex-direction: column;
		gap: 0.3rem;
	}

	.lead {
		font-size: 0.88rem;
		color: var(--muted);
	}

	.name {
		font-family: var(--mono);
		font-size: 0.85rem;
		font-weight: 500;
		font-variant-ligatures: none;
		letter-spacing: -0.01em;
		overflow-wrap: anywhere;
	}

	.chips {
		display: flex;
		flex-wrap: wrap;
		gap: 0.3rem;
	}

	.size {
		flex: none;
	}

	@media (hover: hover) {
		a.row:hover {
			background: var(--surface-2);
		}

		a.row:hover .name,
		a.row:hover .get {
			color: var(--accent);
		}
	}

	details {
		padding: 0.8rem 1.1rem;
		border-top: 1px solid var(--border);
	}

	summary {
		font-family: var(--mono);
		font-size: 0.82rem;
		font-weight: 500;
	}

	pre {
		margin: 0.7rem 0 0;
		font-size: 0.75rem;
		color: var(--muted);
	}

	@media (max-width: 560px) {
		.get,
		.row-icon {
			display: none;
		}

		button {
			padding-inline: 0;
			font-size: 0.7rem;
		}

		a.button {
			width: 100%;
		}
	}
</style>
