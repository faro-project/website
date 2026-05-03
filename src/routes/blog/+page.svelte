<script lang="ts">
	let { data } = $props();
</script>

<style>
	div.blog-story {
		/* padding: 1rem 0; */
	}
</style>

<svelte:head>
	<title>Blog</title>
</svelte:head>

<section>
	<h1>Blog</h1>

	<div>
		{#each data.posts as post}
			<div>
				<a href="/blog/{post.slug}" >
					<span class="info">
						{post.title} * <time>{post.date}</time>
					</span>
				</a>
			</div>
		{/each}

		{#if data.posts.length === 0}
			<p class="text-gray-500 italic">No posts found.</p>
		{/if}
	</div>
</section>