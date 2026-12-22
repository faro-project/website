<script lang="ts">
	import '@fontsource-variable/fira-code';
	import '../app.css';
	import { onNavigate } from '$app/navigation';
	import favicon from '$lib/assets/favicon.svg';
	import MenuBar from '$lib/components/MenuBar.svelte';
	import SiteFooter from '$lib/components/SiteFooter.svelte';

	let { children } = $props();

	// Pages cross-fade under a header that stays put, where the browser can.
	onNavigate((navigation) => {
		if (!document.startViewTransition || navigation.from?.url.pathname === navigation.to?.url.pathname)
			return;
		if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		return new Promise((resolve) => {
			document.startViewTransition(async () => {
				resolve();
				await navigation.complete;
			});
		});
	});
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<title>Faro</title>
</svelte:head>

<div class="site">
	<a class="skip" href="#main">Skip to content</a>
	<MenuBar />
	<main id="main" tabindex="-1">
		{@render children()}
	</main>
	<SiteFooter />
</div>

<style>
	.site {
		display: flex;
		flex-direction: column;
		min-height: 100vh;
		/* The home page's beams run past the edges of a narrow window. */
		overflow-x: clip;
	}

	main {
		flex: 1;
		width: 100%;
		max-width: 62rem;
		margin: 0 auto;
		padding: 2.25rem 20px 4rem;
	}

	main:focus {
		outline: none;
	}

	.skip {
		position: absolute;
		left: -999px;
		top: 0.5rem;
		z-index: 20;
		padding: 0.45rem 0.75rem;
		border: 1px solid var(--border-strong);
		border-radius: var(--radius-sm);
		background: var(--surface);
		font-family: var(--mono);
		font-size: 0.85rem;
	}

	.skip:focus {
		left: 0.5rem;
	}

	@media (max-width: 560px) {
		main {
			padding: 1.5rem 16px 3rem;
		}
	}
</style>
