<script lang="ts">
	import { resolve } from '$app/paths';
	import { posts } from './posts';
	import { messages } from '#lib/i18n.ts';
</script>

<svelte:head>
	<title>{$messages.blogTitle}</title>
	<meta name="description" content={$messages.blogDescription} />
</svelte:head>

<h1 class="mb-2 mt-3 text-4xl font-bold">{$messages.blog}</h1>

{#each $posts as post (post.path)}
	<article class="mt-6 max-w-prose">
		<h2 class="text-2xl font-bold">
			<a href={resolve(post.path)}>{post.title}</a>
		</h2>
		{#if post.preview}
			<img
				class="mt-3"
				src={post.preview.src}
				width={post.preview.width}
				height={post.preview.height}
				alt=""
			/>
		{/if}
		<p class="mt-2">{post.description}</p>
	</article>
{/each}
