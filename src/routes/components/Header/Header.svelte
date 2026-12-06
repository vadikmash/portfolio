<script lang="ts">
	import { messages } from '#lib/i18n.ts';
	import { page } from '$app/state';
	import NavLink from './components/NavLink.svelte';
	import avatarSource from '#lib/images/avatar.webp';

	const isCvPage = $derived(page.route.id === '/cv');
</script>

<header class="flex w-full justify-center py-6">
	<nav class="flex w-full justify-between">
		<ul class="flex flex-wrap items-center gap-4 md:gap-6">
			<NavLink
				label={$messages.displayName}
				path="/"
				isHeader
				alternativeLabel={isCvPage ? $messages.home : ''}
				imageSource={avatarSource}
				imageAlt={$messages.portraitAlt}
				hideImage={isCvPage}
			/>
			<NavLink label={$messages.projectsTab} path="/projects" />
			<NavLink label={$messages.blogTab} path="/blog" />
		</ul>
	</nav>
</header>
