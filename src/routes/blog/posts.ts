import { derived } from 'svelte/store';
import type { RouteId } from '$app/types';
import { story } from '#lib/apartment-story/index.ts';
import overview from '#lib/images/apartment-overview.webp';

type Post = {
	path: RouteId;
	title: string;
	description: string;
	preview?: { src: string; width: number; height: number };
};

export const posts = derived(story, (article): Post[] => [
	{
		path: '/blog/apartment-game',
		title: article.title,
		description: article.description,
		preview: { src: overview, width: 2009, height: 1229 }
	}
]);
