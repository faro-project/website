# sv

Everything you need to build a Svelte project, powered by [`sv`](https://github.com/sveltejs/cli).

## Creating a project

If you're seeing this, you've probably already done this step. Congrats!

```sh
# create a new project
npx sv create my-app
```

To recreate this project with the same configuration:

```sh
# recreate this project
npx sv@0.15.2 create --template minimal --types ts --install npm web
```

## Developing

Once you've created a project and installed dependencies with `npm install` (or `pnpm install` or `yarn`), start a development server:

```sh
npm run dev

# or start the server and open the app in a new browser tab
npm run dev -- --open
```

## Building

The site is static: `npm run build` renders every page to a plain file in `build/`, and nothing runs on a server afterwards.

```sh
npm run build
npm run preview   # serves build/ locally
```

The download pages list the releases of [faro-project/faro](https://github.com/faro-project/faro) as they were **when the site was built**. The build asks GitHub for them, and fails if it can't, so a new release only shows up after a rebuild. Set `GITHUB_TOKEN` to avoid GitHub's limit on requests without a token (60 an hour for each IP address); it is not needed otherwise.

Under `npm run dev`, `/download/?sample` shows made-up releases and `/download/?sample=empty` shows the page with none.

### Docs

The pages under `/docs/` are written in [faro-project/faro](https://github.com/faro-project/faro/tree/main/docs), not here. The build fetches them from its `main` branch and fails if it can't. [`src/lib/docs.ts`](src/lib/docs.ts) lists which documents have a page; add a document there to publish it. If one of them is moved or renamed in Faro, that list has to change too, or the build fails. Links to documents that aren't listed go to GitHub.

To see changes to the documents before they are pushed, point the site at a local copy:

```sh
FARO_DOCS_DIR=../faro/docs npm run dev
```

## Deploying

[`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) builds the site and publishes it on GitHub Pages. It runs:

- on every push to `main`;
- when faro-project/faro publishes a release and sends this repository a `faro-release` event:

  ```sh
  gh api repos/faro-project/website/dispatches -f event_type=faro-release
  ```

- once a day, to pick up changes to the docs, and a release that was published by hand;
- by hand: `gh workflow run deploy.yml`.

In the repository's settings, Pages must have **GitHub Actions** as its source. The site's links start at `/`, so it has to be served from the root of a domain (`faro-project.org`), not from `faro-project.github.io/website/`.

To host it yourself instead, `docker compose up -d --build` builds the same files and serves them with nginx on port 7480. Build the image again to pick up a new release.
