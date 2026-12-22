<script lang="ts">
	// The lighthouse mark, with its two beams carried on past the circle. The
	// mark itself is the brand file, untouched. The beams behind it are drawn in
	// the file's own coordinates: each starts at the lantern and runs along the
	// same two edges as the beam in the mark, so the light lines up at any size.
	import icon from '$lib/assets/faro-icon.svg';

	let { size }: { size: string } = $props();

	const id = $props.id();
	const REACH = 3000;

	// Where the lantern lets the light out, and how steeply its edges fall.
	const Y = 212.6;
	const [UPPER, LOWER] = [57.3 / 227.6, 82.5 / 227.8];
	const beam = (x: number, side: 1 | -1) =>
		`M${x} ${Y}L${x + side * REACH} ${Y + REACH * UPPER}V${Y + REACH * LOWER}z`;
</script>

<div class="lighthouse" style:width={size}>
	<svg viewBox="0 0 567.6 556.1" aria-hidden="true">
		<defs>
			<radialGradient id="{id}-light" gradientUnits="userSpaceOnUse" cx="283.8" cy={Y} r="2000">
				<stop offset="0.13" stop-color="var(--beam)" stop-opacity="0.55" />
				<stop offset="0.45" stop-color="var(--brand)" stop-opacity="0.2" />
				<stop offset="1" stop-color="var(--brand)" stop-opacity="0" />
			</radialGradient>
		</defs>
		<path d={beam(339.6, 1)} fill="url(#{id}-light)" />
		<path d={beam(221.4, -1)} fill="url(#{id}-light)" />
	</svg>
	<img src={icon} alt="" width="568" height="556" />
</div>

<style>
	.lighthouse {
		position: relative;
		flex: none;
	}

	img {
		position: relative;
		display: block;
		width: 100%;
		height: auto;
	}

	svg {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		overflow: visible;
		pointer-events: none;
		/* The lamp comes on once, when the page opens, and stays on. */
		animation: light 0.9s var(--ease-out) both;
	}

	@keyframes light {
		from {
			opacity: 0;
		}
	}
</style>
