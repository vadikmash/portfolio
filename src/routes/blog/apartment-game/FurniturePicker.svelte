<script lang="ts">
	import { onMount } from 'svelte';
	import { asset } from '$app/paths';
	import poster from './media/furniture-picker-poster.webp';
	import finalFrame from './media/furniture-picker-end.webp';

	const animation = asset('blog/apartment-game/furniture-picker.png');
	let frame: HTMLImageElement;
	const controlLabels = {
		ready: 'Play demo',
		playing: 'Stop demo',
		stopped: 'Replay demo',
		finished: 'Replay demo',
		failed: 'Retry demo'
	};
	let playback = $state<keyof typeof controlLabels>('ready');
	let interactive = $state(false);
	let timer: ReturnType<typeof setTimeout>;
	const duration = 9985;

	function stop() {
		clearTimeout(timer);
		playback = 'stopped';
	}

	function onFrameLoad() {
		if (playback === 'playing') {
			timer = setTimeout(() => (playback = 'finished'), duration);
		}
	}

	function onFrameError() {
		if (playback === 'playing') {
			clearTimeout(timer);
			playback = 'failed';
		}
	}

	onMount(() => {
		interactive = true;
		const motion = matchMedia('(prefers-reduced-motion: reduce)');
		const observer = new IntersectionObserver(
			([entry]) => {
				if (entry.intersectionRatio >= 0.6 && !motion.matches && playback === 'ready') {
					playback = 'playing';
					observer.disconnect();
				}
			},
			{ threshold: 0.6 }
		);
		observer.observe(frame);
		function onMotionChange() {
			if (motion.matches && playback === 'playing') stop();
		}
		motion.addEventListener('change', onMotionChange);
		return () => {
			observer.disconnect();
			clearTimeout(timer);
			motion.removeEventListener('change', onMotionChange);
		};
	});
</script>

<figure>
	<img
		bind:this={frame}
		src={playback === 'playing' ? animation : playback === 'finished' ? finalFrame : poster}
		onload={onFrameLoad}
		onerror={onFrameError}
		alt="In the walkthrough, the pointer opens the desk menu, previews another pair in the same room and selects it. The new desks stay in place when the menu closes."
		width="960"
		height="600"
	/>
	<figcaption class="mt-2 text-sm">
		Watch the two white desks as the pointer moves. The teal pair stays after the click. Prices and
		dimensions are hidden in the recording.
		<div>
			{#if interactive}
				{#if playback === 'failed'}
					<p role="status">The demo couldn’t load.</p>
				{/if}
				<button
					class="mt-2 cursor-pointer rounded border px-3 py-1 text-sm"
					type="button"
					onclick={() => (playback === 'playing' ? stop() : (playback = 'playing'))}
				>
					{controlLabels[playback]}
				</button>
			{:else}
				<a class="text-sm" href={animation} download="furniture-picker.png">
					Download the animated demo
				</a>
			{/if}
		</div>
	</figcaption>
</figure>
