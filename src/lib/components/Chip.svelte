<script lang="ts">
	import type { Snippet } from 'svelte';

	let { tone = 'plain', children }: { tone?: 'plain' | 'warn' | 'solid'; children: Snippet } =
		$props();
</script>

<span class="chip {tone}">{@render children()}</span>

<style>
	.chip {
		display: inline-block;
		padding: 0.05rem 0.5rem;
		border: 1px solid var(--border);
		border-radius: 999px;
		font-size: 0.65rem;
		line-height: 1.5;
		color: var(--text-gray);
		white-space: nowrap;
	}

	.warn {
		color: var(--accent);
		border-color: rgb(241 158 75 / 0.5);
		background-color: rgb(241 158 75 / 0.1);
	}

	.solid {
		color: var(--bg-color);
		border-color: var(--accent);
		background-color: var(--accent);
		font-weight: bold;
		text-transform: uppercase;
		letter-spacing: 0.1em;
	}
</style>
