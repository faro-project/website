<script lang="ts">
    let { data } = $props();

    const Content = $derived(data.content);
</script>

<style>
    div.authors {
        color: var(--text-gray)
    }

    div.revised {
        color: var(--text-gray)
    }
</style>

<article class="prose">
    <hr>

    <div><b>{data.meta.title}</b> * <b>{data.meta.date}</b></div>
    {#if data.meta.revised}
        <div class="revised">(revised {data.meta.revised})</div>
    {/if}
    {#if data.meta.authors}
        <div class="authors">
            by 
            {#each data.meta.authors as author, index}
                <b><i>{author}</i></b>{index < data.meta.authors.length - 1 ? ', ' : ''}
            {/each}
        </div>
    {/if}

    <hr>
    
    <Content />
</article>