<script lang="ts">
	import icon from '$lib/assets/faro-icon.svg';
	import Chip from './Chip.svelte';

	let { title, tagline, beta = true }: { title: string; tagline: string; beta?: boolean } =
		$props();
</script>

<header class="hero">
	<img src={icon} alt="" width="100" height="98" />
	<div>
		<h1>{title} {#if beta}<Chip tone="solid">beta</Chip>{/if}</h1>
		<p>{tagline}</p>
	</div>
</header>

<style>
	.hero {
		--icon: 5rem;
		--pad: 1.5rem;

		position: relative;
		isolation: isolate;
		overflow: hidden;
		display: flex;
		align-items: center;
		gap: 1.25rem;
		margin-top: 1rem;
		padding: var(--pad);
		border: 1px solid var(--border);
		border-radius: 12px;
		background: radial-gradient(120% 160% at 0% 0%, #35291d 0%, var(--surface) 60%);
	}

	/* The lighthouse's two beams, carried on past the mark. The square is
	   centred on the lantern, which sits a little above the middle of the icon. */
	.hero::before {
		content: '';
		position: absolute;
		z-index: -1;
		width: 80rem;
		height: 80rem;
		left: calc(var(--pad) + var(--icon) / 2 - 40rem);
		top: calc(50% - var(--icon) * 0.118 - 40rem);
		background: conic-gradient(
			transparent 90deg,
			rgb(237 112 67 / 0.3) 97deg,
			rgb(241 158 75 / 0.12) 105deg,
			transparent 112deg,
			transparent 248deg,
			rgb(241 158 75 / 0.12) 255deg,
			rgb(237 112 67 / 0.3) 263deg,
			transparent 270deg
		);
		mask-image: radial-gradient(circle closest-side, #000 4%, transparent 62%);
		animation: sway 7s ease-in-out infinite alternate;
	}

	@keyframes sway {
		from {
			transform: rotate(-5deg);
		}
		to {
			transform: rotate(4deg);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.hero::before {
			animation: none;
		}
	}

	img {
		flex: none;
		width: var(--icon);
		height: auto;
	}

	h1 {
		margin: 0;
		font-size: 1.7rem;
		line-height: 1.2;
	}

	h1 :global(.chip) {
		vertical-align: middle;
	}

	p {
		margin: 0.4rem 0 0;
		font-size: 0.85rem;
		color: var(--text-gray);
	}

	@media (max-width: 32rem) {
		.hero {
			--icon: 3.25rem;
			--pad: 1rem;
			gap: 0.9rem;
		}

		h1 {
			font-size: 1.25rem;
		}

		p {
			font-size: 0.75rem;
		}
	}
</style>
