<script lang="ts">
	import { resolve } from '$app/paths';
	import type { RouteId } from '$app/types';
	import { page } from '$app/state';

	const {
		label,
		path,
		isHeader = false,
		alternativeLabel = '',
		imageSource = '',
		imageAlt = '',
		hideImage = false
	}: {
		label: string;
		path: RouteId;
		isHeader?: boolean;
		alternativeLabel?: string;
		imageSource?: string;
		imageAlt?: string;
		hideImage?: boolean;
	} = $props();

	const isCurrentPath = $derived(page.route.id === path);
</script>

<li aria-current={isCurrentPath ? 'page' : undefined}>
	{#if isCurrentPath && isHeader}
		<h1 class="flex items-center justify-center">
			{#if imageSource}
				<a href={resolve(path)} class={`border-none ${hideImage ? 'w-0' : ''}`}>
					<img
						src={imageSource}
						alt={imageAlt}
						class={`mr-2 h-9 w-9 rounded-full ${hideImage ? 'w-0' : ''}`}
					/>
				</a>
			{/if}
			<a href={resolve(path)} class="border-none font-bold text-current">
				{alternativeLabel || label}
			</a>
		</h1>
	{:else}
		<span class="flex items-center justify-center">
			{#if imageSource}
				<a href={resolve(path)} class={`border-none ${hideImage ? 'w-0' : ''}`}>
					<img
						src={imageSource}
						alt={imageAlt}
						class={`mr-2 h-9 w-9 rounded-full ${hideImage ? 'w-0' : ''}`}
					/>
				</a>
			{/if}
			<a href={resolve(path)} class={isCurrentPath ? 'border-none font-bold text-current' : ''}>
				{alternativeLabel || label}
			</a>
		</span>
	{/if}
</li>
