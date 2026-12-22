<script lang="ts">
	import { page } from '$app/state';
	import wordmark from '$lib/assets/faro-wordmark.svg';

	const links = [
		{ href: '/docs/', label: 'Docs' },
		{ href: '/blog/', label: 'Blog' },
		{ href: '/download/', label: 'Download' }
	];
</script>

<header>
	<div class="bar">
		<a class="brand" href="/" aria-label="Faro, home">
			<img src={wordmark} alt="" width="75" height="24" />
		</a>
		<nav aria-label="Main">
			{#each links as link (link.href)}
				<a
					href={link.href}
					aria-current={page.url.pathname === link.href
						? 'page'
						: page.url.pathname.startsWith(link.href)
							? 'true'
							: undefined}>{link.label}</a
				>
			{/each}
		</nav>
	</div>
</header>

<style>
	header {
		position: sticky;
		top: 0;
		z-index: 10;
		border-bottom: 1px solid var(--border);
		background: color-mix(in srgb, var(--bg) 82%, transparent);
		backdrop-filter: saturate(1.4) blur(10px);
		-webkit-backdrop-filter: saturate(1.4) blur(10px);
		view-transition-name: site-header;
	}

	.bar {
		display: flex;
		align-items: stretch;
		justify-content: space-between;
		gap: 1rem;
		max-width: 62rem;
		height: 3.5rem;
		margin: 0 auto;
		padding: 0 20px;
	}

	.brand {
		display: flex;
		align-items: center;
	}

	.brand img {
		display: block;
	}

	nav {
		display: flex;
		gap: 0.15rem;
		margin-right: -0.65rem;
	}

	nav a {
		position: relative;
		display: flex;
		align-items: center;
		padding: 0 0.65rem;
		font-family: var(--mono);
		font-size: 0.85rem;
		font-weight: 500;
		color: var(--muted);
		text-decoration: none;
	}

	nav a:hover,
	nav a[aria-current] {
		color: var(--text);
	}

	nav a[aria-current]::after {
		content: '';
		position: absolute;
		left: 0.65rem;
		right: 0.65rem;
		bottom: -1px;
		height: 2px;
		border-radius: 2px 2px 0 0;
		background: var(--brand);
	}

	nav a:focus-visible {
		outline-offset: -4px;
	}

	@media (max-width: 560px) {
		.bar {
			padding: 0 16px;
		}

		nav a {
			padding: 0 0.5rem;
			font-size: 0.82rem;
		}

		nav {
			margin-right: -0.5rem;
		}

		nav a[aria-current]::after {
			left: 0.5rem;
			right: 0.5rem;
		}
	}
</style>
