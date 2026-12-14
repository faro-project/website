<script lang="ts">
	import favicon from '$lib/assets/favicon.svg';
    import MenuBar from '$lib/components/MenuBar.svelte';

	let { children } = $props();
</script>

<style>
    @font-face {
        font-family: 'Fira Code';
        src: url('/font/FiraCode.ttf') format('truetype');
        font-weight: normal;
        font-style: normal;
    }

	/* :root {
		--bg-color: #f3f4f6;
		--text-color: #111827;
	} */

	:root /*:global(html.dark)*/ {
		--bg-color: #212121;
		--text-color: #f3f4f6;
		--text-gray: #c6c6c6;
		--accent: #F19D4B;
		--surface: #292929;
		--border: #3d3d3d;
	}

    :global(html) {
		font-family: 'Fira Code', monospace;
		font-size: 125%;
		color: var(--text-color);
		background-color: var(--bg-color);
    }

	:global(body) {
        font-size: 1rem;
		margin: 1.5rem;
    }

	:global(h1, h2, h3, h4, h5, h6) {
		/* font-family: 'Libre Baskerville'; */
		margin-top: 1rem;
		margin-bottom: 0;
	}

	:global(a) {
		font-family: 'Fira Code', monospace;
		color: var(--accent);
		text-decoration: none;
	}

	:global(a:hover) {
		text-decoration: underline;
	}

	main {
        max-width: 40rem;
        margin: 0 auto;
    }
</style>

<svelte:head>
	<link rel="icon" href={favicon} />
	<title>Faro</title>
</svelte:head>

<main>
	<MenuBar />
	{@render children()}
</main>