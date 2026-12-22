<script lang="ts">
	import { REPO_URL } from '$lib/releases';
</script>

<footer>
	<div class="inner">
		<span>Faro is free software, under the AGPL.</span>
		<span class="links">
			<a href={REPO_URL}>Source code</a>
			<a href="{REPO_URL}/blob/main/SECURITY.md">Report a vulnerability</a>
		</span>
	</div>
</footer>

<style>
	footer {
		border-top: 1px solid var(--border);
		font-family: var(--mono);
		font-size: 0.75rem;
		color: var(--muted);
	}

	.inner {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.5rem 1.5rem;
		max-width: 62rem;
		margin: 0 auto;
		padding: 1.1rem 20px 1.4rem;
	}

	.links {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem 1.25rem;
	}

	a {
		color: var(--muted);
	}

	a:hover {
		color: var(--text);
	}

	@media (max-width: 560px) {
		.inner {
			padding-inline: 16px;
		}
	}
</style>
