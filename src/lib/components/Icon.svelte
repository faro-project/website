<script lang="ts" module>
	// Small line icons, drawn on a 24 by 24 grid. They are generic shapes on
	// purpose: no operating system's logo is used.

	const rect = (x: number, y: number, w: number, h: number, r = 1.5) =>
		`M${x + r} ${y}h${w - 2 * r}a${r} ${r} 0 0 1 ${r} ${r}v${h - 2 * r}a${r} ${r} 0 0 1 -${r} ${r}` +
		`h-${w - 2 * r}a${r} ${r} 0 0 1 -${r} -${r}v-${h - 2 * r}a${r} ${r} 0 0 1 ${r} -${r}z`;

	const circle = (cx: number, cy: number, r: number) =>
		`M${cx - r} ${cy}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 -${2 * r} 0`;

	const icons = {
		download: ['M12 4v11', 'M7 10.5l5 5 5-5', 'M5 20h14'],
		laptop: [rect(5, 5, 14, 10), 'M2.5 18.5h19'],
		window: [rect(4, 4, 16, 16), 'M12 4v16', 'M4 12h16'],
		terminal: [rect(3.5, 5, 17, 14), 'M7.5 10l3 2.5-3 2.5', 'M13 15h3.5'],
		phone: [rect(7, 3, 10, 18, 2), 'M11 18h2'],
		tablet: [rect(4.5, 3, 15, 18, 2), 'M11 18h2'],
		server: [rect(4, 4, 16, 7), rect(4, 13, 16, 7), 'M7.5 7.5h.01', 'M7.5 16.5h.01'],
		people: [
			circle(9, 8, 3),
			'M3.5 19.5c0-3 2.5-5 5.5-5s5.5 2 5.5 5',
			'M15.5 5.3a3 3 0 0 1 0 5.4',
			'M17 14.8c2.1.6 3.5 2.4 3.5 4.7'
		],
		shield: ['M12 3l7 3v5.5c0 4.3-2.9 7.6-7 9-4.1-1.4-7-4.7-7-9V6z', 'M9 12l2.2 2.2L15 10'],
		flask: ['M9 3h6', 'M10 3v6.2L4.8 18a2 2 0 0 0 1.7 3h11a2 2 0 0 0 1.7-3L14 9.2V3', 'M7.6 14.5h8.8'],
		warning: ['M12 4.5l8.5 14.5h-17z', 'M12 10v4', 'M12 16.6h.01'],
		file: ['M7 3.5h7l4 4v12.5a.5.5 0 0 1-.5.5h-10.5a.5.5 0 0 1-.5-.5v-16a.5.5 0 0 1 .5-.5z', 'M14 3.5v4h4'],
		box: ['M12 3l8 4.2v9.6L12 21l-8-4.2V7.2z', 'M4 7.2l8 4.3 8-4.3', 'M12 11.5V21'],
		question: [circle(12, 12, 8.5), 'M9.6 9.6a2.5 2.5 0 1 1 3.6 2.3c-.8.4-1.2 1-1.2 1.9', 'M12 16.6h.01'],
		lock: [rect(4.5, 10.5, 15, 10, 2), 'M8 10.5V7.5a4 4 0 0 1 8 0v3'],
		key: [circle(8, 15.5, 4), 'M11 12.5L19.5 4', 'M16 7.5l3 3'],
		bell: ['M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 1.5h-15z', 'M10 21h4'],
		blur: [rect(3.5, 5, 17, 14), 'M8 9.5h.01', 'M12 9.5h.01', 'M16 9.5h.01', 'M8 14.5h.01', 'M12 14.5h.01', 'M16 14.5h.01'],
		pen: ['M4 20l1-4.5L16 4.5l3.5 3.5L8.5 19z', 'M13.5 7l3.5 3.5'],
		back: ['M19 12H5', 'M10.5 6.5L5 12l5.5 5.5'],
		arrow: ['M5 12h14', 'M13.5 6.5L19 12l-5.5 5.5']
	} as const;

	export type IconName = keyof typeof icons;
</script>

<script lang="ts">
	let { name, size = '1.2em' }: { name: IconName; size?: string } = $props();
</script>

<svg
	viewBox="0 0 24 24"
	width={size}
	height={size}
	fill="none"
	stroke="currentColor"
	stroke-width="2"
	stroke-linecap="round"
	stroke-linejoin="round"
	aria-hidden="true"
>
	{#each icons[name] as d (d)}
		<path {d} />
	{/each}
</svg>

<style>
	svg {
		flex: none;
		vertical-align: -0.2em;
	}
</style>
