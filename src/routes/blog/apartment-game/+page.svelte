<script lang="ts">
	import { title, description } from './post';
	import overview from '#lib/images/apartment-overview.webp';
	import bed from './media/view-from-bed.webp';
	import burgundy from './media/burgundy-rug.webp';
	import olive from './media/olive-rug.webp';
	import FurniturePicker from './FurniturePicker.svelte';
</script>

<svelte:head>
	<title>{title} - Vadim Mashnitsky</title>
	<meta name="description" content={description} />
</svelte:head>

<article lang="en" class="mt-3 pb-8">
	<h1 class="text-4xl font-bold">{title}</h1>

	<figure>
		<img
			src={overview}
			width="2009"
			height="1229"
			alt="A cutaway of the apartment, showing where the workspaces and bed share one room."
			fetchpriority="high"
			decoding="async"
		/>
		<figcaption class="mt-2 text-sm">
			The apartment we could walk around before choosing the furniture.
		</figcaption>
	</figure>

	<h2 class="mt-8 text-2xl font-bold">Two desks in the room where we unwind</h2>

	<p>
		When my girlfriend and I moved into a one-room apartment, we both needed somewhere to work. I
		could draw two desks on the floor plan and see that they fit. What I couldn’t picture was the
		view from the sofa once we’d closed our laptops. Would it still feel like a living room?
	</p>

	<p>
		We tried moving furniture around on the plan while flicking between product photos. Every time I
		opened another tab, I had to rebuild the room in my head. So I used AI to help turn our plan,
		photos and furniture shortlist into a little apartment we could walk around in a browser. We
		could finally stand in the doorway and look at the same idea.
	</p>

	<h2 class="mt-8 text-2xl font-bold">How we tried furniture in place</h2>

	<p>
		Take the desks. In walk mode, I go up to one and point at it. A little card tells me what I’m
		looking at. A right-click opens its list of alternatives, right there in the room. I hover over
		a model with dark teal drawers, and both white desks change in front of me. I can move back to
		the first option and watch the old pair reappear. The chairs, shelves and my viewpoint stay put,
		so it’s easy to see what’s changed.
	</p>

	<p>
		Hovering is just a try-on. I click when I want to keep a pair. If I close the menu instead, the
		planner puts back the desks we started with. Either way, I can carry on walking from the same
		spot.
	</p>

	<FurniturePicker />

	<h2 class="mt-8 text-2xl font-bold">The fun started when we sat down</h2>

	<p>
		The bed gave us a reason to do more than stand in the doorway. We could try a different frame,
		walk past its foot on the way to the desks, then turn the TV towards the bed and lie down to try
		the view from the pillow. I’d built this to make shopping quicker. I hadn’t accounted for how
		much we’d enjoy playing house in a place we already lived.
	</p>

	<figure>
		<img
			src={bed}
			width="2009"
			height="1229"
			alt="The television turned towards the bed, seen from the pillow."
			loading="lazy"
			decoding="async"
		/>
		<figcaption class="mt-2 text-sm">Trying the view from the pillow.</figcaption>
	</figure>

	<p>
		The rugs were where we kept going back for one more look. With the burgundy one down, my eye
		went straight to the floor. A quieter pattern brought the bookshelves back into view. We could
		sit on the sofa, switch to evening light, and leave the room that way. Next time we opened it,
		the browser remembered our choices.
	</p>

	<div class="grid gap-4 sm:grid-cols-2">
		<figure>
			<img
				src={burgundy}
				width="1440"
				height="900"
				alt="Burgundy rug between the desks and bed."
				loading="lazy"
				decoding="async"
			/>
			<figcaption class="mt-2 text-sm">The burgundy rug.</figcaption>
		</figure>
		<figure>
			<img
				src={olive}
				width="1440"
				height="900"
				alt="A pale patterned rug seen from the same spot."
				loading="lazy"
				decoding="async"
			/>
			<figcaption class="mt-2 text-sm">Same spot, different rug.</figcaption>
		</figure>
	</div>

	<h2 class="mt-8 text-2xl font-bold">What we took away</h2>

	<p>
		I’d still want to feel a rug underfoot before buying it. But I no longer had to guess how it
		would feel to spend an evening in the same room where we worked. Sitting together on the virtual
		sofa, trying just one more rug, I could see past the desks and picture us at home.
	</p>

	<p><a href="https://vadikmash.github.io/mebel-lina/">Walk around the apartment</a></p>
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
