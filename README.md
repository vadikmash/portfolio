# sv

Everything you need to build a Svelte project, powered by [`sv`](https://github.com/sveltejs/cli).

## Creating a project

If you're seeing this, you've probably already done this step. Congrats!

```bash
# create a new project in the current directory
npx sv create

# create a new project in my-app
npx sv create my-app
```

## Developing

Install the dependencies with the pnpm version pinned in `package.json`, then start Vite:

```bash
pnpm install --frozen-lockfile
pnpm dev
```

With Corepack installed, `corepack pnpm` runs the pinned version even when an older pnpm is on your path.

## Building

To create a production version of your app:

```bash
pnpm build
```

You can preview the production build with `pnpm preview`.

> To deploy your app, you may need to install an [adapter](https://svelte.dev/docs/kit/adapters) for your target environment.
