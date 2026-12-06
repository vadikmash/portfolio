<script lang="ts">
	import { resolve } from '$app/paths';
	import overview from '#lib/images/apartment-overview.webp';
	import { messages } from '#lib/i18n.ts';
</script>

<svelte:head>
	<title>{$messages.projectsTitle}</title>
	<meta name="description" content={$messages.projectsDescription} />
</svelte:head>

<h1 class="mb-2 mt-3 text-4xl font-bold">{$messages.projects}</h1>

<article
	class="mt-6 grid items-start gap-3 sm:grid-cols-[1fr_40%] sm:grid-rows-[auto_1fr] sm:gap-x-4 sm:gap-y-2"
>
	<h2 class="text-2xl font-bold">
		<a href="https://vadikmash.github.io/mebel-lina/">{$messages.apartmentPlanner}</a>
	</h2>
	<img
		class="sm:col-start-2 sm:row-span-2 sm:row-start-1"
		src={overview}
		width="2009"
		height="1229"
		alt=""
	/>
	<div>
		<p>{$messages.apartmentDescription}</p>
		<p class="mt-3 flex flex-wrap gap-x-4 gap-y-2">
			<a href="https://vadikmash.github.io/mebel-lina/">{$messages.exploreApartment}</a>
			<a href={resolve('/blog/apartment-game')}>{$messages.readApartmentStory}</a>
		</p>
	</div>
</article>
