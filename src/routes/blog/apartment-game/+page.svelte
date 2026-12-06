<script lang="ts">
	import { story } from '#lib/apartment-story/index.ts';
	import overview from '#lib/images/apartment-overview.webp';
	import bed from './media/view-from-bed.webp';
	import burgundy from './media/burgundy-rug.webp';
	import olive from './media/olive-rug.webp';
	import { asset } from '$app/paths';
	import pickerPoster from './media/furniture-picker-poster.webp';
	import walkPoster from './media/apartment-walk-poster.webp';
	import ArticleDemo from './ArticleDemo.svelte';
</script>

<svelte:head>
	<title>{$story.title} - Vadim Mashnitsky</title>
	<meta name="description" content={$story.description} />
</svelte:head>

<article class="mt-3 pb-8">
	<h1 class="text-4xl font-bold">{$story.title}</h1>

	<figure>
		<img
			src={overview}
			width="2009"
			height="1229"
			alt={$story.overviewAlt}
			fetchpriority="high"
			decoding="async"
		/>
		<figcaption class="mt-2 text-sm">
			{$story.overviewCaption}
		</figcaption>
	</figure>

	<p>
		{$story.intro}
	</p>

	<p>
		{$story.model}
	</p>

	<ArticleDemo
		id="apartment-walk"
		animation={asset('blog/apartment-game/apartment-walk.gif')}
		poster={walkPoster}
		width={720}
		height={450}
		alt={$story.walkAlt}
		caption={$story.walkCaption}
	/>

	<p>{$story.walkTest}</p>

	<h2 class="mt-8 text-2xl font-bold">{$story.pickerHeading}</h2>

	<p>
		{$story.preview}
	</p>

	<ArticleDemo
		id="furniture-picker"
		animation={asset('blog/apartment-game/furniture-picker.png')}
		poster={pickerPoster}
		width={960}
		height={600}
		alt={$story.demoAlt}
		caption={$story.demoCaption}
	/>

	<p>
		{$story.selection}
	</p>

	<p>{$story.compareLayout}</p>

	<h2 class="mt-8 text-2xl font-bold">{$story.eveningHeading}</h2>

	<p>
		{$story.bed}
	</p>

	<figure>
		<img src={bed} width="2009" height="1229" alt={$story.bedAlt} loading="lazy" decoding="async" />
		<figcaption class="mt-2 text-sm">{$story.bedCaption}</figcaption>
	</figure>

	<p>
		{$story.rugs}
	</p>

	<div class="grid gap-4 sm:grid-cols-2">
		<figure>
			<img
				src={burgundy}
				width="1440"
				height="900"
				alt={$story.burgundyAlt}
				loading="lazy"
				decoding="async"
			/>
			<figcaption class="mt-2 text-sm">{$story.burgundyCaption}</figcaption>
		</figure>
		<figure>
			<img
				src={olive}
				width="1440"
				height="900"
				alt={$story.oliveAlt}
				loading="lazy"
				decoding="async"
			/>
			<figcaption class="mt-2 text-sm">{$story.oliveCaption}</figcaption>
		</figure>
	</div>

	<p>
		{$story.conclusion}
	</p>

	<p><a href="https://vadikmash.github.io/mebel-lina/">{$story.walk}</a></p>
</article>

<style>
	article > :global(p) {
		max-width: 68ch;
		margin-top: 1rem;
		line-height: 1.65;
	}
	article > :global(figure),
	article > div {
		margin-top: 1.5rem;
	}
</style>
