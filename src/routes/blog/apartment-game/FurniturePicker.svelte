<script lang="ts">
	import { asset } from '$app/paths';
	import { story } from '#lib/apartment-story/index.ts';
	import poster from './media/furniture-picker-poster.webp';

	let failed = $state(false);
</script>

<figure id="furniture-picker">
	<picture>
		{#if !failed}
			<source
				media="(prefers-reduced-motion: no-preference)"
				srcset={asset('blog/apartment-game/furniture-picker.png')}
			/>
		{/if}
		<img
			src={poster}
			alt={$story.demoAlt}
			width="960"
			height="600"
			loading="lazy"
			onerror={() => (failed = true)}
		/>
	</picture>
	<figcaption class="mt-2 text-sm">{$story.demoCaption}</figcaption>
</figure>
