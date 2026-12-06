<script lang="ts">
	import avatarSource from '#lib/images/avatar.webp';

	import { messages } from '#lib/i18n.ts';

	const today = new Date();
	const beginningOfCareer = new Date(2019, 0, 15);
	const millisecondsInYear = 1000 * 60 * 60 * 24 * 365;
	const yearsOfExperience = Math.floor(
		(today.getTime() - beginningOfCareer.getTime()) / millisecondsInYear
	);
</script>

<svelte:head>
	<title>{$messages.cvTitle}</title>
	<meta name="description" content={$messages.cvDescription} />
</svelte:head>

<section
	class="mt-3 flex flex-col items-start justify-between gap-5 border-b border-gray-200 pb-6 md:flex-row"
>
	<div class="md:basis-2/3">
		<div class="flex items-center gap-5">
			<img
				src={avatarSource}
				alt={$messages.displayName}
				class="-ml-0 h-[70px] w-[70px] rounded-full"
			/>
			<div class="flex flex-col">
				<h2 class="text-2xl font-bold md:text-3xl">{$messages.displayName}</h2>
				<h3 class="mt-1 pl-1 font-light text-gray-400 md:text-lg">{$messages.role}</h3>
			</div>
		</div>
	</div>

	<ul class="flex flex-wrap gap-x-4 gap-y-1 md:flex-col md:items-end">
		<li><a href="https://github.com/vadikmash">GitHub</a></li>
		<li><a href="https://linkedin.com/in/vadikmash">LinkedIn</a></li>
		<li><a href="mailto:vadikmash@gmail.com">vadikmash@gmail.com</a></li>
	</ul>
</section>

<section class="mt-5 border-b border-gray-200 pb-6">
	<ul class="flex flex-col gap-3">
		<li>
			<strong>{$messages.summary}</strong>
			{$messages.summaryText(yearsOfExperience)}
		</li>
		<li><strong>{$messages.experience}</strong> {yearsOfExperience}+</li>
		<li><strong>{$messages.english}</strong> {$messages.englishLevel}</li>
	</ul>
</section>

<section class="mt-5 border-b border-gray-200 pb-6">
	<h4 class="text-xl font-bold">{$messages.skills}</h4>
</section>

<section class="mt-5 border-b border-gray-200 pb-6">
	<h4 class="text-xl font-bold">{$messages.employment}</h4>
</section>

<section class="mt-5 flex flex-wrap items-start justify-between gap-y-5">
	<h4 class="text-xl font-bold">{$messages.education}</h4>

	<ul class="flex flex-col gap-y-3">
		<li>
			<strong><a href="https://bsu.by" target="_blank"> {$messages.university}</a></strong>
			(2018 - 2022):<br />
			{$messages.degree}
		</li>
		<li>
			<strong><a href="https://rs.school/" target="_blank"> The Rolling Scopes School</a></strong>
			(2019):<br />
			<a href="https://app.rs.school/certificate/n4la9xpk" target="_blank">
				{$messages.certificate}
			</a>
		</li>
	</ul>
</section>
