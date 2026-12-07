---
name: portfolio-article
description: Draft, revise, or localize a first-person project article for this SvelteKit portfolio. Use it for the accompanying product screenshots, interactive demos, blog preview, and review PR when those are part of the article request.
---

# Portfolio article

Start with the decision the reader should understand. For the apartment story, two people could fit their desks along one wall on paper. What they wanted to see was whether they could still walk past the furniture and how the room would look from their chairs.

## Find the story in the project

- Gather the author's brief, their latest corrections, and the source project they authorized you to inspect. Use `git log --oneline -- <path>`, `git show <commit>`, and `rg` to trace the features behind the story. Run the product and try them. Commits establish when a feature appeared. The author's account establishes why they wanted it.
- Sketch the opening problem, two or three decisions, and the outcome. For each decision, connect a question to a feature and something the author could see or do afterward. The desk picker earned its place because hovering a model swaps both desks while the viewer stays put. End with what the author could decide and what was still open.
- Draft in the language the author is reviewing. Use their approved title, first-person voice, and concrete details. For the apartment story, keep real locations, measurements, and prices out of the copy and captures. Describe a purchase or a personal reaction only if the author confirms it.
- On this article, an Astra writing agent used the feature history and the author's corrections, and a Humanizer pass tightened the prose. When using that workflow, give the writer the brief, evidence, and exclusions. Edit the result as one voice, then check every first-person claim again. For a draft-only request, return the requested draft for review. [Humanizer](https://github.com/blader/humanizer)

## Capture what the paragraph describes

1. Choose a moment with a visible consequence. For the desk picker, open the menu before recording, hover several models from the same viewpoint, then select one. For the living-room walk, pass the bed and both desks, unfold the sofa, and step back so the reader can judge the remaining aisle.
2. Run the actual product in Chrome. Use Playwright to set a repeatable viewport and starting state, wait for the scene to render, and drive the interaction with pointer or keyboard input. For timed captures, advance the Playwright clock between inputs and save frames in a temporary directory. If screenshots omit the pointer, draw it at the recorded coordinates. Review the first frame and the outcome at phone width.
3. Use WebP for stills. The furniture picker used a looping APNG to retain fine menu text, and the walk used a short GIF. Pillow was used to inspect decoded frames and make matching WebP posters. Trim setup time and hold the final state long enough to read. The helper below reports playback duration and builds a contact sheet from the encoded file. Inspect the sheet and watch the loop in the article.

From the repo root, with Python and Pillow available, run this against the existing picker or substitute the new article's assets. To verify a lossless poster exported from the first playback frame, pass `--first-frame-poster PATH`. Compare a lossy WebP visually.

```sh
python3 .agents/skills/portfolio-article/scripts/inspect_demo.py \
  static/blog/apartment-game/furniture-picker.png \
  --sheet "${TMPDIR:-/tmp}/portfolio-picker-review.jpg"
```

## Place the story in the portfolio

- Start at `src/routes/blog/+page.svelte` and follow its imports to find the article metadata in the current checkout. The apartment route is `src/routes/blog/apartment-game/+page.svelte`. Its initial version used a route-local `post.ts`. The localized version uses `src/routes/blog/posts.ts` and `src/lib/apartment-story/`. Reuse the pattern present on the target branch. [Localized article and review examples](https://github.com/vadikmash/portfolio/pull/8)
- Keep the existing layout and typography. Put the lead image immediately after the title, use it for the Blog preview when available, and put each demo next to the paragraph it illustrates. Use real image dimensions. Keep article stills and posters with the route, shared images in `src/lib/images/`, and animations under `static/blog/<slug>/`. Follow the existing route's base-path handling for media and links.
- Check `src/lib/i18n.ts` and `src/lib/translations.ts` for supported locales. For a localized article, adapt the reviewed story into English, Spanish, Chinese, Russian, Belarusian, and Georgian. Include metadata, headings, captions, alt text, and links. Translation work can be split by language when delegated. Compare each version against the same approved facts. If a Projects entry is in scope, use `src/routes/projects/+page.svelte` and link the project name to the live product.

## Verify and hand off

Run `pnpm run lint`, `pnpm run check`, and `pnpm run build`. Serve the build with `pnpm run preview`. Review the affected behavior in Chrome using the applicable [Modern Web Guidance](https://developer.chrome.com/docs/modern-web-guidance).

- Open the post from Blog on a phone-sized viewport. Check title, lead image, line wrapping, captions, and preview. Exercise browser language detection, the footer override, and persistence across reloads. Read each changed locale in context.
- Watch the actual loops on mobile and desktop. Confirm the intended object changes and the result is legible. Test reduced motion and a failed animation request against the static poster. Keep the lead image high priority and defer below-the-fold media.
- For a requested publication change, use a purpose-based branch and Conventional Commit. Upload review screenshots or clips to GitHub and embed the attachments in a small PR table with descriptive column headings. Commit the media readers see in the article. Keep raw captures and PR-only screenshots outside the repository. Share the preview and open PR for review. Merge through the PR only when the author explicitly requests it.
