<script lang="ts" module>
	import type { IconName } from './Icon.svelte';

	export type LinkRow = {
		href: string;
		title: string;
		about?: string;
		/** A date or such, set at the end of the row. */
		stamp?: string;
		icon?: IconName;
	};
</script>

<script lang="ts">
	// A list of places to go, inside one bordered box.
	import Icon from './Icon.svelte';

	let { rows }: { rows: LinkRow[] } = $props();
</script>

<ul class="card">
	{#each rows as row (row.href)}
		<li>
			<a href={row.href}>
				{#if row.icon}<span class="tile"><Icon name={row.icon} size="1.25rem" /></span>{/if}
				<span class="text">
					<span class="title">{row.title}</span>
					{#if row.about}<span class="about">{row.about}</span>{/if}
				</span>
				{#if row.stamp}<time class="stamp">{row.stamp}</time>{/if}
				<span class="arrow"><Icon name="arrow" size="1.1rem" /></span>
			</a>
		</li>
	{/each}
</ul>

<style>
	ul {
		margin: 0;
		padding: 0;
		list-style: none;
	}

	li + li {
		border-top: 1px solid var(--border);
	}

	a {
		display: flex;
		align-items: center;
		gap: 0.9rem;
		padding: 0.85rem 1.1rem;
		color: var(--text);
		text-decoration: none;
		transition: background-color var(--dur-1);
	}

	a:focus-visible {
		outline-offset: -2px;
	}

	.text {
		flex: 1;
		min-width: 0;
	}

	.title {
		display: block;
		font-family: var(--mono);
		font-size: 0.92rem;
		font-weight: 600;
		letter-spacing: -0.01em;
	}

	.about {
		display: block;
		margin-top: 0.1rem;
		font-size: 0.9rem;
		line-height: 1.5;
		color: var(--muted);
	}

	.stamp {
		flex: none;
	}

	.arrow {
		flex: none;
		color: var(--muted);
		transition:
			color var(--dur-1),
			translate var(--dur-1) var(--ease);
	}

	@media (hover: hover) {
		a:hover {
			color: var(--text);
			background: var(--surface-2);
		}

		a:hover .arrow {
			color: var(--accent);
			translate: 2px 0;
		}
	}
</style>
