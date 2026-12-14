<script lang="ts">
	import { DOCS_URL } from '$lib/releases';
</script>

<style>
	aside {
		margin: 1rem 0;
		padding: 0.75rem 1rem;
		border: 1px solid var(--accent);
		border-left-width: 0.4rem;
	}

	.label {
		color: var(--accent);
		font-weight: bold;
		text-transform: uppercase;
		letter-spacing: 0.08em;
	}

	p {
		margin: 0.4rem 0 0;
		font-size: 0.85rem;
	}
</style>

<aside aria-label="Beta software">
	<div class="label">Beta only</div>
	<p>
		Faro is still in beta, and <b>every download here is a beta build</b>. There is no stable
		release yet. Expect bugs, false alarms and things that change between versions, and don't
		depend on it yet.
	</p>
	<p>
		Read the <a href="{DOCS_URL}/BETA.md">beta guide</a> before you install anything. It says what
		works, what doesn't, and
		<a href="{DOCS_URL}/BETA.md#5-reporting-problems">how to report a problem</a>.
	</p>
</aside>
