// Shared between the build (which fetches releases) and the download pages.

export const REPO = 'faro-project/faro';
export const REPO_URL = `https://github.com/${REPO}`;
export const RELEASES_URL = `${REPO_URL}/releases`;
export const DOCS_URL = `${REPO_URL}/blob/main/docs`;

export type OS = 'macos' | 'windows' | 'linux' | 'android' | 'ios';
export type Arch = 'arm64' | 'x64';
export type Platform = { os: OS | null; arch: Arch | null };

/** What a release file is: one of the three things Faro ships, or a side file. */
export type AssetKind = 'faro' | 'ally' | 'server' | 'checksums' | 'other';

export type Asset = {
	name: string;
	url: string;
	size: number;
	sha256: string | null;
	kind: AssetKind;
	os: OS | null;
	/** null means the file isn't tied to one architecture (or doesn't say). */
	arch: Arch | null;
	/** An unsigned, debug or development build, going by the file name. */
	dev: boolean;
};

export type Release = {
	tag: string;
	version: string;
	url: string;
	publishedAt: string | null;
	beta: boolean;
	/**
	 * Development builds for testers, not a signed release: what the release
	 * workflow of faro-project/faro publishes under a `dry-run-` tag.
	 */
	development: boolean;
	assets: Asset[];
};

export const OS_NAMES: Record<OS, string> = {
	macos: 'macOS',
	windows: 'Windows',
	linux: 'Linux',
	android: 'Android',
	ios: 'iPhone / iPad'
};

/** For where there is little room. */
export const OS_SHORT_NAMES: Record<OS, string> = { ...OS_NAMES, ios: 'iOS' };

const OS_BY_EXTENSION: Record<string, OS> = {
	pkg: 'macos',
	dmg: 'macos',
	msi: 'windows',
	exe: 'windows',
	deb: 'linux',
	rpm: 'linux',
	appimage: 'linux',
	apk: 'android',
	ipa: 'ios'
};

/**
 * Works out what a release file is from its name, following the names the
 * release workflow in faro-project/faro gives them, for example:
 *   Faro-0.8.0-beta.1.pkg, Faro-0.8.0-beta.1-x64.msi,
 *   Faro-Ally-0.8.0-beta.1-macos-arm64-unsigned.dmg,
 *   faro-server-0.8.0-beta.1-linux-aarch64, SHA256SUMS
 */
export function classifyAsset(name: string): Pick<Asset, 'kind' | 'os' | 'arch' | 'dev'> {
	const lower = name.toLowerCase();
	const none = { os: null, arch: null, dev: false };

	if (lower.startsWith('sha256sums')) return { kind: 'checksums', ...none };
	// Licence notices that sit next to each server binary.
	if (lower.endsWith('.txt')) return { kind: 'other', ...none };

	const arch: Arch | null = /aarch64|arm64/.test(lower)
		? 'arm64'
		: /x86_64|amd64|x64/.test(lower)
			? 'x64'
			: null;
	const dev = /(^|[-_.])(dev|debug|unsigned)([-_.]|$)/.test(lower);

	if (lower.startsWith('faro-server-')) {
		return { kind: 'server', os: lower.includes('linux') ? 'linux' : null, arch, dev };
	}

	const os = OS_BY_EXTENSION[lower.split('.').at(-1) ?? ''] ?? null;
	if (os && lower.startsWith('faro-ally-')) return { kind: 'ally', os, arch, dev };
	if (os && lower.startsWith('faro-')) return { kind: 'faro', os, arch, dev };

	return { kind: 'other', ...none };
}

/** Whether a file can run on a platform. An unknown architecture matches either. */
export function runsOn(asset: Asset, platform: Platform): boolean {
	if (!platform.os || asset.os !== platform.os) return false;
	return !asset.arch || !platform.arch || asset.arch === platform.arch;
}

/** What to say about a file, for example ["macOS", ".pkg", "Apple Silicon and Intel"]. */
export function assetTraits(asset: Asset): string[] {
	if (!asset.os) return [];

	const extension = asset.name.includes('.') ? asset.name.split('.').at(-1) : null;
	const traits = [OS_NAMES[asset.os]];
	if (asset.kind !== 'server' && extension) traits.push(`.${extension}`);

	if (asset.os === 'macos') {
		traits.push(
			asset.arch === 'arm64'
				? 'Apple Silicon only'
				: asset.arch === 'x64'
					? 'Intel only'
					: 'Apple Silicon and Intel'
		);
	} else if (asset.arch) {
		traits.push(asset.arch === 'arm64' ? 'ARM64' : asset.os === 'windows' ? '64-bit (x64)' : 'x86_64');
	}

	return traits;
}

/** What a User-Agent string, and the browser's platform name if it gives one, say about a device. */
export function platformFromUserAgent(userAgent: string, platformHint = ''): Platform {
	const hint = platformHint.replaceAll('"', '').toLowerCase();

	const hints: Record<string, OS> = {
		android: 'android',
		ios: 'ios',
		windows: 'windows',
		macos: 'macos',
		linux: 'linux'
	};

	let os: OS | null = null;
	if (/android/i.test(userAgent)) os = 'android';
	else if (/iphone|ipad|ipod/i.test(userAgent)) os = 'ios';
	else if (/windows/i.test(userAgent)) os = 'windows';
	else if (/macintosh|mac os x/i.test(userAgent)) os = 'macos';
	else if (/linux|x11|cros/i.test(userAgent)) os = 'linux';
	else os = hints[hint] ?? null;

	// The User-Agent says little that is true about the processor: every Mac
	// claims to be Intel, and Chrome says x86_64 on any Linux or Windows
	// machine. Only "arm" is worth believing. detectPlatform asks the browser
	// for the real answer.
	const arch: Arch | null =
		os !== 'macos' && os !== 'ios' && /aarch64|arm64/i.test(userAgent) ? 'arm64' : null;

	return { os, arch };
}

/**
 * The visitor's platform, as well as the browser will say. Browser only: the
 * site is built to static files, so no server sees the visitor's request.
 */
export async function detectPlatform(): Promise<Platform> {
	type UserAgentData = {
		platform?: string;
		getHighEntropyValues?: (hints: string[]) => Promise<{ architecture?: string; bitness?: string }>;
	};
	const data = (navigator as Navigator & { userAgentData?: UserAgentData }).userAgentData;

	let { os, arch } = platformFromUserAgent(navigator.userAgent, data?.platform);

	// An iPad calls itself a Mac, but a Mac has no touch screen.
	if (os === 'macos' && navigator.maxTouchPoints > 1) os = 'ios';

	try {
		const values = await data?.getHighEntropyValues?.(['architecture', 'bitness']);
		if (values?.architecture === 'arm') arch = 'arm64';
		else if (values?.architecture === 'x86' && values.bitness === '64') arch = 'x64';
	} catch {
		// The browser refused: keep the guess.
	}

	return { os, arch };
}

export function describePlatform(platform: Platform): string {
	if (!platform.os) return 'unknown';
	const name = OS_NAMES[platform.os];
	if (platform.os === 'ios' || platform.os === 'android' || !platform.arch) return name;
	if (platform.os === 'macos') return `${name} (${platform.arch === 'arm64' ? 'Apple Silicon' : 'Intel'})`;
	return `${name} (${platform.arch === 'arm64' ? 'ARM64' : 'x64'})`;
}

export function formatSize(bytes: number): string {
	if (bytes < 1024) return `${bytes} B`;
	if (bytes < 1024 ** 2) return `${(bytes / 1024).toFixed(0)} KB`;
	if (bytes < 1024 ** 3) return `${(bytes / 1024 ** 2).toFixed(1)} MB`;
	return `${(bytes / 1024 ** 3).toFixed(2)} GB`;
}

export function formatDate(iso: string | null): string {
	return iso ? iso.slice(0, 10) : '';
}
