<script lang="ts">
	import Icon, { type IconName } from '$lib/components/Icon.svelte';
	import Lighthouse from '$lib/components/Lighthouse.svelte';
	import LinkRows from '$lib/components/LinkRows.svelte';
	import { DOCS_URL, REPO_URL } from '$lib/releases';

	// What this page says about Faro follows its README. Change it there first.
	const path: { icon: IconName; where: string; title: string; text: string }[] = [
		{
			icon: 'laptop',
			where: 'Your device',
			title: 'Looks, and forgets',
			text: 'Faro detects explicit content on the device. Frames are in memory only long enough to classify and blur, and no unblurred image is ever stored.'
		},
		{
			icon: 'lock',
			where: 'A Faro instance',
			title: 'Carries a sealed report',
			text: 'The instance is an encrypted mailbox. It stores ciphertext and the little it needs to deliver it, and never decrypts anything.'
		},
		{
			icon: 'people',
			where: 'Your allies',
			title: 'Open it, and reach out',
			text: 'The people you chose get a summary, a timeline and heavily blurred thumbnails.'
		}
	];

	const promises: { icon: IconName; title: string; text: string }[] = [
		{
			icon: 'blur',
			title: 'No unblurred images, anywhere',
			text: "None is stored by anyone, including on the member's own device."
		},
		{
			icon: 'key',
			title: 'Members control the keys',
			text: 'Devices only encrypt to ally keys the member has signed, so nobody who runs or breaks into the server can add an eavesdropper.'
		},
		{
			icon: 'bell',
			title: 'Tamper-evident, not tamper-proof',
			text: 'You can switch Faro off on your own computer. Your allies are told, or at least see it stop checking in.'
		},
		{
			icon: 'server',
			title: 'No central service',
			text: 'A church, a college, a small group or one person runs their own instance.'
		}
	];
</script>

<svelte:head>
	<title>Faro: screen accountability among people you trust</title>
	<meta
		name="description"
		content="Faro is free, open-source, self-hosted screen accountability. An accountability tool, not a surveillance tool."
	/>
</svelte:head>

<section class="hero">
	<Lighthouse size="clamp(8.5rem, 24vw, 13rem)" />
	<h1>
		Free, <span class="whole">open-source</span>, <span class="whole">self-hosted</span> screen accountability.
	</h1>
	<p>
		Faro is an accountability tool, not a surveillance tool. You choose to install it on your own
		computer, and you invite people you trust: your <strong>allies</strong>.
	</p>
	<div class="actions">
		<a class="button primary" href="/download/"><Icon name="download" /> Download Faro</a>
		<a class="button secondary" href="/docs/">Read the docs</a>
	</div>
</section>

<section class="section">
	<h2>Where a report goes</h2>
	<ol class="path">
		{#each path as stop (stop.where)}
			<li>
				<div class="node"><Icon name={stop.icon} size="1.5rem" /></div>
				<div>
					<span class="eyebrow">{stop.where}</span>
					<h3>{stop.title}</h3>
					<p>{stop.text}</p>
				</div>
			</li>
		{/each}
	</ol>
	<p class="limit">
		An instance's operator can't read anyone's reports, with one limit: members and allies use the
		instance's web app, so they trust its operator not to change it.
		<a href="{DOCS_URL}/ARCHITECTURE.md#53-trusting-the-instance-operator"
			>What trusting an operator means</a
		>
	</p>
</section>

<section class="section">
	<h2>Private by construction</h2>
	<ul class="card promises">
		{#each promises as promise (promise.title)}
			<li>
				<span class="mark"><Icon name={promise.icon} size="1.35rem" /></span>
				<div>
					<h3>{promise.title}</h3>
					<p>{promise.text}</p>
				</div>
			</li>
		{/each}
	</ul>
</section>

<section class="section">
	<h2>Find your way in</h2>
	<LinkRows
		rows={[
			{
				href: '/docs/member-guide/',
				icon: 'laptop',
				title: 'Member guide',
				about: 'Put Faro on your own Mac, Windows PC or iPhone.'
			},
			{
				href: '/docs/ally-guide/',
				icon: 'people',
				title: 'Ally guide',
				about: 'Someone invited you to be their ally.'
			},
			{
				href: '/docs/self-hosting/',
				icon: 'server',
				title: 'Self-hosting',
				about: 'Run an instance for your church, your group or yourself.'
			},
			{ href: '/blog/', icon: 'pen', title: 'Blog', about: 'Where the idea for Faro came from.' },
			{ href: REPO_URL, icon: 'terminal', title: 'Source code', about: 'Read it, or help build it.' }
		]}
	/>
</section>

<style>
	.hero {
		display: flex;
		flex-direction: column;
		align-items: center;
		padding: 2.5rem 0 1.5rem;
		text-align: center;
	}

	/* The words stand in front of the light. */
	.hero > :not(:first-child) {
		position: relative;
	}

	h1 {
		max-width: 36rem;
		margin: 2.25rem 0 0.9rem;
		font-size: clamp(1.5rem, 4.4vw, 2.3rem);
		line-height: 1.2;
	}

	/* Never broken at its hyphen. */
	.whole {
		white-space: nowrap;
	}

	.hero p {
		max-width: 36rem;
		margin: 0;
		font-size: 1.06rem;
		color: var(--muted);
	}

	.hero strong {
		color: var(--text);
	}

	.actions {
		display: flex;
		flex-wrap: wrap;
		justify-content: center;
		gap: 0.6rem;
		margin-top: 1.6rem;
	}

	.section > h2 {
		margin-bottom: 1rem;
	}

	/* Device, instance, allies: three stops on one line. */

	.path {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.path li {
		position: relative;
		padding-right: 1.75rem;
	}

	.path li:not(:last-child)::before {
		content: '';
		position: absolute;
		top: 1.625rem;
		left: 3.25rem;
		right: 0;
		height: 2px;
		background: linear-gradient(90deg, var(--beam), var(--brand));
	}

	.node {
		position: relative;
		display: grid;
		place-items: center;
		width: 3.25rem;
		height: 3.25rem;
		margin-bottom: 1rem;
		border: 2px solid var(--brand);
		border-radius: 50%;
		background: var(--surface);
		color: var(--accent);
	}

	.path .eyebrow {
		margin-bottom: 0.2rem;
	}

	h3 {
		margin-bottom: 0.3rem;
		font-size: 1rem;
	}

	.path p,
	.promises p {
		margin: 0;
		font-size: 0.94rem;
		color: var(--muted);
	}

	.limit {
		margin: 1.5rem 0 0;
		max-width: 44rem;
		font-size: 0.88rem;
		color: var(--muted);
	}

	/* Four in one box, with a hairline between them. */

	.promises {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 1px;
		margin: 0;
		padding: 0;
		list-style: none;
		background: var(--border);
	}

	.promises li {
		display: flex;
		gap: 0.9rem;
		padding: 1.2rem 1.25rem;
		background: var(--surface);
	}

	.mark {
		flex: none;
		color: var(--accent);
	}

	@media (max-width: 720px) {
		.hero {
			padding-top: 1.5rem;
		}

		.path {
			grid-template-columns: 1fr;
		}

		.path li {
			display: flex;
			gap: 1rem;
			padding: 0 0 1.75rem;
		}

		.path li:last-child {
			padding-bottom: 0;
		}

		.path li:not(:last-child)::before {
			top: 3.25rem;
			bottom: 0;
			left: calc(1.625rem - 1px);
			right: auto;
			width: 2px;
			height: auto;
			background: linear-gradient(var(--beam), var(--brand));
		}

		.node {
			flex: none;
			margin: 0;
		}

		.promises {
			grid-template-columns: 1fr;
		}
	}
</style>
