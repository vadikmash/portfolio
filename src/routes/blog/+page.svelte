<script lang="ts">
	import { resolve } from '$app/paths';
	import { title, description } from './apartment-game/post';
	import { messages } from '#lib/i18n.ts';
</script>

<svelte:head>
	<title>{$messages.blogTitle}</title>
	<meta name="description" content={$messages.blogDescription} />
</svelte:head>

<h1 class="mb-2 mt-3 text-4xl font-bold">{$messages.blog}</h1>

<div class="mt-6 max-w-prose" lang="en">
	<h2 class="text-2xl font-bold">
		<a href={resolve('/blog/apartment-game')} hreflang="en">{title}</a>
	</h2>
	<p class="mt-2">{description}</p>
</div>
