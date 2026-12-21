/**
 * Asks GitHub's API for something, and throws if it doesn't answer with it.
 * The site is static, so this only happens while it is being built.
 */
export async function askGitHub(
	path: string,
	what: string,
	accept = 'application/vnd.github+json'
): Promise<Response> {
	// A token isn't needed, but GitHub allows only 60 requests an hour without
	// one for each IP address, and a build on GitHub Actions shares its address
	// with many others. The deploy workflow passes its own token.
	const token = process.env.GITHUB_TOKEN;

	const response = await fetch(`https://api.github.com/${path}`, {
		headers: {
			Accept: accept,
			'X-GitHub-Api-Version': '2022-11-28',
			'User-Agent': 'faro-project-website',
			...(token ? { Authorization: `Bearer ${token}` } : {})
		},
		signal: AbortSignal.timeout(15000)
	});
	if (!response.ok) throw new Error(`Could not get ${what}: GitHub answered ${response.status}`);
	return response;
}
