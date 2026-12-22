<script lang="ts">
	import type { Snippet } from 'svelte';

	let { tone = 'plain', children }: { tone?: 'plain' | 'warn'; children: Snippet } = $props();
</script>

<span class="chip {tone}">{@render children()}</span>

<style>
	.chip {
		display: inline-flex;
		align-items: center;
		padding: 0.05rem 0.45rem;
		border: 1px solid var(--border);
		border-radius: 3px;
		background: var(--surface-2);
		font-family: var(--mono);
		font-size: 0.7rem;
		font-weight: 500;
		line-height: 1.5;
		letter-spacing: 0;
		color: var(--muted);
		white-space: nowrap;
		vertical-align: 0.1em;
	}

	.warn {
		color: var(--warn);
		background: var(--warn-bg);
		border-color: color-mix(in srgb, var(--warn) 30%, transparent);
	}
</style>
