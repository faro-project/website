import { readFile } from 'node:fs/promises';
import path from 'node:path';
import GithubSlugger from 'github-slugger';
import { Marked } from 'marked';
import { DOCS, type DocInfo } from '$lib/docs';
import { DOCS_URL, REPO, REPO_URL } from '$lib/releases';
import { askGitHub } from './github';

export type Doc = DocInfo & {
	/** The document's own first heading, as HTML. */
	heading: string;
	/** Everything after that heading, as HTML. */
	html: string;
	/** Its sections, or none if the document has a list of contents of its own. */
	contents: { id: string; html: string }[];
	/** Where the document is on GitHub. */
	source: string;
};

const BRANCH = 'main';

// One fetch serves a whole build. `npm run dev` asks again after five minutes.
const FRESH_FOR = 5 * 60 * 1000;

let pending: Promise<Doc[]> | null = null;
let askedAt = 0;

/** Where a link in a document leads: to its page here if it has one, or to GitHub. */
export function resolveLink(href: string, file: string): string {
	if (/^([a-z][a-z\d+.-]*:|\/\/|#)/i.test(href)) return href;

	const [target, anchor] = href.split('#');
	const resolved = path.posix.join('docs', path.posix.dirname(file), target);
	const doc = DOCS.find((doc) => `docs/${doc.file}` === resolved);
	const page = doc ? `/docs/${doc.slug}/` : `${REPO_URL}/blob/${BRANCH}/${resolved}`;
	return anchor ? `${page}#${anchor}` : page;
}

function resolveImage(src: string, file: string): string {
	if (/^([a-z][a-z\d+.-]*:|\/\/)/i.test(src)) return src;
	const resolved = path.posix.join('docs', path.posix.dirname(file), src);
	return `https://raw.githubusercontent.com/${REPO}/${BRANCH}/${resolved}`;
}

const escapeHtml = (text: string) =>
	text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

/** The text of some HTML that marked wrote. */
const plainText = (html: string) =>
	html
		.replace(/<[^>]+>/g, '')
		.replaceAll('&lt;', '<')
		.replaceAll('&gt;', '>')
		.replaceAll('&quot;', '"')
		.replaceAll('&#39;', "'")
		.replaceAll('&amp;', '&');

/**
 * Renders a document the way GitHub does. The documents are written for
 * GitHub, and their links to each other's sections rely on the ids it gives
 * to headings. (The blog's mdsvex reads Markdown as Svelte code instead, where
 * a stray `<` or `{` is an error, and gives headings no ids.)
 */
export function renderDoc(info: DocInfo, markdown: string): Doc {
	const slugger = new GithubSlugger();
	const sections: Doc['contents'] = [];
	let heading: string | null = null;

	const marked = new Marked({
		gfm: true,
		walkTokens(token) {
			if (token.type === 'link') token.href = resolveLink(token.href, info.file);
			if (token.type === 'image') token.href = resolveImage(token.href, info.file);
		},
		renderer: {
			heading({ tokens, depth }) {
				const html = this.parser.parseInline(tokens);
				const id = slugger.slug(plainText(html));
				if (depth === 1 && heading === null) {
					heading = html;
					return '';
				}
				// A link can't hold another link, so the list of contents gets the text only.
				if (depth === 2) sections.push({ id, html: escapeHtml(plainText(html)) });
				return `<h${depth} id="${id}">${html}</h${depth}>\n`;
			},
			// "[for example https://example.org]" looks like a link to marked, with the
			// bracket in the address. GitHub shows such a thing as text.
			link({ href, tokens }) {
				const broken = /^https?:/i.test(href) && !URL.canParse(href);
				return broken ? this.parser.parseInline(tokens) : false;
			},
			// The documents have no HTML in them. If one ever does, show it as text.
			html({ text }) {
				return text.trimStart().startsWith('<!--') ? '' : escapeHtml(text);
			}
		}
	});

	const html = marked
		.parse(markdown, { async: false })
		// Wide tables scroll on their own, not with the page.
		.replaceAll('<table>', '<div class="table"><table>')
		.replaceAll('</table>', '</table></div>');

	return {
		...info,
		heading: heading ?? escapeHtml(info.title),
		html,
		contents: sections.some((section) => section.id === 'contents') ? [] : sections,
		source: `${DOCS_URL}/${info.file}`
	};
}

async function fetchDocs(): Promise<Doc[]> {
	// Take every document from the same commit, even if someone pushes meanwhile.
	const response = await askGitHub(
		`repos/${REPO}/commits/${BRANCH}`,
		`the latest commit of ${REPO}`,
		'application/vnd.github.sha'
	);
	const commit = (await response.text()).trim();

	return Promise.all(
		DOCS.map(async (info) => {
			const url = `https://raw.githubusercontent.com/${REPO}/${commit}/docs/${info.file}`;
			const response = await fetch(url, { signal: AbortSignal.timeout(15000) });
			if (!response.ok) {
				throw new Error(
					`Could not get docs/${info.file} of ${REPO}: GitHub answered ${response.status}. ` +
						'If it was moved or renamed, change src/lib/docs.ts.'
				);
			}
			return renderDoc(info, await response.text());
		})
	);
}

/**
 * The documents that this site shows, from the main branch of Faro.
 *
 * Like the releases, they are fetched while the site is being built, and a
 * document that can't be fetched fails the build, so that the site that is
 * already published stays up.
 *
 * Set FARO_DOCS_DIR to a local docs folder to see changes to them before they
 * are pushed.
 */
export function getDocs(): Promise<Doc[]> {
	const folder = process.env.FARO_DOCS_DIR;
	if (folder) {
		return Promise.all(
			DOCS.map(async (info) => renderDoc(info, await readFile(path.join(folder, info.file), 'utf8')))
		);
	}

	if (!pending || Date.now() - askedAt > FRESH_FOR) {
		askedAt = Date.now();
		pending = fetchDocs().catch((error) => {
			pending = null;
			throw error;
		});
	}
	return pending;
}
