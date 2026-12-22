<script lang="ts">
	import { DOCS_URL } from '$lib/releases';
	import Icon from './Icon.svelte';

	/** `development`: what is on offer is development builds for testers, not a signed beta. */
	let { development = false }: { development?: boolean } = $props();
</script>

<aside aria-label="Beta software">
	<span class="icon"><Icon name="flask" size="1.25rem" /></span>
	<div>
		{#if development}
			<div class="label">Beta only: development builds</div>
			<p>
				Faro is still in beta, and <b>there is no signed release yet</b>. Every download here is a
				development build for people who agreed to test Faro. Nothing here is signed by the Faro
				project or updates itself, and on a computer a development build's monitoring can be got
				around.
			</p>
			<p>
				Install one only if an instance has invited you to test, and read
				<a href="{DOCS_URL}/BETA.md#if-you-were-given-a-test-build">If you were given a test build</a>
				first. Expect bugs and false alarms, and please
				<a href="{DOCS_URL}/BETA.md#5-reporting-problems">report what goes wrong</a>.
			</p>
		{:else}
			<div class="label">Beta only</div>
			<p>
				Faro is still in beta, and <b>every download here is a beta build</b>. There is no stable
				release yet. Expect bugs, false alarms and things that change between versions, and don't
				depend on it yet.
			</p>
			<p>
				Read the <a href="{DOCS_URL}/BETA.md">beta guide</a> before you install anything. It says
				what works, what doesn't, and
				<a href="{DOCS_URL}/BETA.md#5-reporting-problems">how to report a problem</a>.
			</p>
		{/if}
	</div>
</aside>

<style>
	aside {
		display: flex;
		gap: 0.8rem;
		margin: 1rem 0;
		padding: 0.9rem 1.1rem;
		border: 1px solid color-mix(in srgb, var(--warn) 22%, var(--border));
		border-left: 2px solid var(--warn);
		border-radius: var(--radius-sm);
		background: color-mix(in srgb, var(--warn) 7%, var(--surface));
	}

	.icon {
		flex: none;
		color: var(--warn);
	}

	.label {
		font-family: var(--mono);
		font-size: 0.95rem;
		font-weight: 600;
		letter-spacing: -0.02em;
	}

	p {
		max-width: 48rem;
		margin: 0.35rem 0 0;
		font-size: 0.94rem;
		line-height: 1.55;
	}
</style>
