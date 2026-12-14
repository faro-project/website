<script lang="ts">
	import { DOCS_URL } from '$lib/releases';
	import Icon from './Icon.svelte';

	/** `development`: what is on offer is development builds for testers, not a signed beta. */
	let { development = false }: { development?: boolean } = $props();
</script>

<aside aria-label="Beta software">
	<div class="badge"><Icon name="flask" size="1.4rem" /></div>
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
		gap: 0.9rem;
		margin: 1rem 0;
		padding: 0.9rem 1rem;
		border: 1px solid rgb(241 158 75 / 0.55);
		border-radius: 12px;
		background-color: rgb(241 158 75 / 0.08);
	}

	.badge {
		flex: none;
		display: grid;
		place-items: center;
		width: 2.4rem;
		height: 2.4rem;
		border-radius: 50%;
		color: var(--bg-color);
		background-color: var(--accent);
	}

	.label {
		color: var(--accent);
		font-weight: bold;
		text-transform: uppercase;
		letter-spacing: 0.1em;
	}

	p {
		margin: 0.4rem 0 0;
		font-size: 0.8rem;
	}

	a {
		text-decoration: underline;
	}

	@media (max-width: 32rem) {
		.badge {
			display: none;
		}
	}
</style>
