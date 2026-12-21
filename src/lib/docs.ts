// The parts of Faro's documentation that this site shows. The text itself is
// in faro-project/faro, under docs/, and src/lib/server/docs.ts fetches it
// from there while the site is being built.

export type DocInfo = {
	/** The page's address: /docs/<slug>/ */
	slug: string;
	/** The file, from docs/ in faro-project/faro. */
	file: string;
	title: string;
	description: string;
};

/**
 * Every page under /docs/, in the order the index lists them. To show another
 * document, add it here: links to it from the others then stay on this site.
 */
export const DOC_GROUPS: { title: string; docs: DocInfo[] }[] = [
	{
		title: 'Using Faro',
		docs: [
			{
				slug: 'member-guide',
				file: 'MEMBER-GUIDE.md',
				title: 'Member guide',
				description:
					'Adding your Mac, Windows PC or iPhone, from the enrollment link to approving it, and leaving.'
			},
			{
				slug: 'ally-guide',
				file: 'ALLY-GUIDE.md',
				title: 'Ally guide',
				description: 'For allies, from accepting an invitation to having the conversation.'
			}
		]
	},
	{
		title: 'Running an instance',
		docs: [
			{
				slug: 'self-hosting',
				file: 'SELF-HOSTING.md',
				title: 'Self-hosting',
				description: 'Setting up, backing up and upgrading a Faro instance of your own.'
			},
			{
				slug: 'privacy-notice',
				file: 'operators/PRIVACY-NOTICE.md',
				title: 'Privacy notice template',
				description: 'A starting point for the notice an operator gives to the people they serve.'
			},
			{
				slug: 'illegal-material',
				file: 'operators/ILLEGAL-MATERIAL.md',
				title: 'If you see apparently illegal material',
				description: 'What operators and allies should do, and what not to do.'
			}
		]
	}
];

export const DOCS: DocInfo[] = DOC_GROUPS.flatMap((group) => group.docs);
