<script lang="ts">
	let {
		id,
		animation,
		poster,
		width,
		height,
		alt,
		caption
	}: {
		id: string;
		animation: string;
		poster: string;
		width: number;
		height: number;
		alt: string;
		caption: string;
	} = $props();

	let failed = $state(false);
</script>

<figure {id}>
	<picture>
		{#if !failed}
			<source media="(prefers-reduced-motion: no-preference)" srcset={animation} />
		{/if}
		<img src={poster} {alt} {width} {height} loading="lazy" onerror={() => (failed = true)} />
	</picture>
	<figcaption class="mt-2 text-sm">{caption}</figcaption>
</figure>
