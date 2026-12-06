<script lang="ts">
	import { onMount } from 'svelte';
	import { initializeLocale, languages, messages, preference, setPreference } from '#lib/i18n.ts';
	import Header from './components/Header/Header.svelte';
	import '../app.css';

	let { children } = $props();
	onMount(initializeLocale);
</script>

<div class="mx-auto max-w-[800px] px-3">
	<div class="flex min-h-screen flex-col">
		<Header />
		<main class="flex-1">
			{@render children()}
		</main>
	</div>

	<footer class="py-3">
		<div>© {new Date().getFullYear()} Vadzim Mashnitski</div>
		<a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA</a>
		<label class="mt-2 flex items-center gap-2">
			<span>{$messages.language}</span>
			<select
				class="rounded border px-1"
				value={$preference}
				onchange={(event) => setPreference(event.currentTarget.value)}
			>
				<option value="auto">{$messages.automatic}</option>
				{#each languages as language (language.code)}
					<option value={language.code} lang={language.code}>{language.name}</option>
				{/each}
			</select>
		</label>
	</footer>
</div>
