// The site is built to static files: every page is rendered once, at build
// time, and nothing runs on a server afterwards.
export const prerender = true;

// Each page is written as <path>/index.html, which is what the site's own
// links (/blog/, /download/) ask a static host for.
export const trailingSlash = 'always';
