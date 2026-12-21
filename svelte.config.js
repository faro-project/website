import { mdsvex } from 'mdsvex';
import adapter from '@sveltejs/adapter-static';

/** @type {import('@sveltejs/kit').Config} */
const config = {
	compilerOptions: {
		// Force runes mode for the project, except for libraries. Can be removed in svelte 6.
		runes: ({ filename }) => filename.split(/[/\\]/).includes('node_modules') ? undefined : true
	},
	kit: {
		// The whole site is built to plain files (see src/routes/+layout.ts), for
		// GitHub Pages or any other static host. 404.html is what such a host
		// serves for an address that has no page.
		adapter: adapter({ fallback: '404.html' }),
		prerender: {
			// The documents under /docs/ come from faro-project/faro. A link there to
			// a heading that has since changed is worth a warning, but shouldn't keep
			// the rest of the site from being published.
			handleMissingId: ({ path, message }) => {
				if (!path.startsWith('/docs/')) throw new Error(message);
				console.warn(message);
			}
		}
	},
	preprocess: [mdsvex({ extensions: ['.svx', '.md'] })],
	extensions: ['.svelte', '.svx', '.md']
};

export default config;
