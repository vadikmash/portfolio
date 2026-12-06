<script lang="ts">
	import { messages } from '#lib/i18n.ts';
</script>

<svelte:head>
	<title>{$messages.projectsTitle}</title>
	<meta name="description" content={$messages.projectsDescription} />
</svelte:head>

<h1 class="mb-2 mt-3 text-4xl font-bold">{$messages.projects}</h1>
