<script lang="ts">
	import Chip from './Chip.svelte';
	import Lighthouse from './Lighthouse.svelte';

	let { title, tagline, beta = true }: { title: string; tagline: string; beta?: boolean } =
		$props();
</script>

<header>
	<div class="words">
		<h1>{title} {#if beta}<Chip tone="warn">beta</Chip>{/if}</h1>
		<p>{tagline}</p>
	</div>
	<Lighthouse size="var(--mark)" />
</header>

<style>
	header {
		--mark: 6.5rem;

		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 1.5rem;
		padding: 1.75rem 3.5rem 1.75rem 1.75rem;
		border: 1px solid var(--border);
		border-radius: var(--radius);
		background: var(--surface);
		box-shadow: var(--shadow);
		overflow: hidden;
	}

	/* In front of the light. */
	.words {
		position: relative;
		z-index: 1;
	}

	h1 {
		margin: 0;
	}

	h1 :global(.chip) {
		vertical-align: middle;
	}

	p {
		margin: 0.25rem 0 0;
		color: var(--muted);
	}

	@media (max-width: 560px) {
		header {
			--mark: 3.5rem;
			gap: 1rem;
			padding: 1.1rem;
		}

		/* No room for the light beside the words. */
		header :global(.lighthouse svg) {
			display: none;
		}

		h1 {
			font-size: 1.3rem;
		}

		p {
			font-size: 0.9rem;
		}
	}
</style>
