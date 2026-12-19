<script lang="ts">
	// The whole rosary on one page, for whoever leads it: the opening prayers, the five mysteries in
	// order, each with its Gospel and a reflection to read aloud, then the closing prayers; a box for
	// each prayer the leader says and, under it, what everybody answers.
	import { HomeButton } from '@leo-os/shared';
	import { keepAwake, letSleep } from '$lib/device';
	import { SETS } from '$lib/mysteries';
	import { rosaryOf, TOTAL } from '$lib/prayers';
	import { rosary } from '$lib/rosary.svelte';
	import Icon from '$lib/components/Icon.svelte';
	import PrayerItem from '$lib/components/PrayerItem.svelte';

	/** Untouched this long, the phone is no longer being led from: its screen may lock again. */
	const IDLE = 10 * 60 * 1000;

	const sections = $derived(rosaryOf(rosary.set));
	const setName = $derived(SETS.find((set) => set.id === rosary.set)?.name.toLowerCase() ?? '');
	const caption = $derived(
		`Misterios ${setName} · ${rosary.finished ? 'terminado' : `${rosary.count} de ${TOTAL}`}`
	);

	let idle = $state(false);
	let idleTimer: ReturnType<typeof setTimeout> | undefined;

	function touched() {
		idle = false;
		clearTimeout(idleTimer);
		idleTimer = setTimeout(() => (idle = true), IDLE);
	}

	$effect(() => {
		touched();
		const onshow = () => {
			if (document.visibilityState === 'visible') touched();
		};
		document.addEventListener('visibilitychange', onshow);
		return () => {
			document.removeEventListener('visibilitychange', onshow);
			clearTimeout(idleTimer);
			letSleep();
		};
	});

	// On while the rosary is being led, which is when the leader reads from it without touching it.
	$effect(() => {
		if (!rosary.finished && !idle) keepAwake();
		else letSleep();
	});

	function restart() {
		if (rosary.count && !confirm('¿Empezar el rosario de nuevo? Se quitan todas las marcas.')) return;
		rosary.restart();
		window.scrollTo({ top: 0, behavior: 'smooth' });
	}
</script>

<svelte:window onpointerdown={touched} onkeydown={touched} />

<div class="screen">
	<header>
		<button
			class="icon-button"
			onclick={restart}
			disabled={!rosary.started}
			aria-label="Empezar de nuevo"
			title="Empezar de nuevo"
		>
			<Icon name="reset" />
		</button>
		<HomeButton />
	</header>

	<h1>Rosario</h1>
	<p class="caption">{caption}</p>

	<div class="sets" role="group" aria-label="Misterios">
		{#each SETS as set (set.id)}
			<button
				class="set"
				class:on={rosary.set === set.id}
				aria-pressed={rosary.set === set.id}
				onclick={() => rosary.pick(set.id)}
			>
				<span class="set-name">{set.name}</span>
				<span class="set-days">{set.days}</span>
			</button>
		{/each}
	</div>

	{#each sections as section, index (index)}
		<section class="section" aria-labelledby="section-{index}">
			<p class="heading">{section.heading}</p>
			<h2 id="section-{index}">{section.title}</h2>

			{#if section.reading}
				<div class="reading">
					<p class="label">
						Evangelio según {section.reading.gospel}
						<span class="verses">{section.reading.verses}</span>
					</p>
					<p class="text">{section.reading.text}</p>
					{#if section.reflection}
						<p class="label">Reflexión</p>
						<p class="text">{section.reflection}</p>
					{/if}
				</div>
			{/if}

			<ul class="group">
				{#each section.prayers as prayer (prayer.id)}
					<PrayerItem
						{prayer}
						section={section.heading}
						done={rosary.done.has(prayer.id)}
						ontoggle={() => rosary.toggle(prayer.id)}
					/>
				{/each}
			</ul>
		</section>
	{/each}

	{#if rosary.finished}
		<div class="end">
			<p class="end-title">Rosario terminado</p>
			<button class="end-button" onclick={restart}>Empezar de nuevo</button>
		</div>
	{/if}
</div>

<style>
	.screen {
		max-width: 640px;
		margin: 0 auto;
		padding: 0 16px calc(48px + env(safe-area-inset-bottom));
	}

	header {
		display: flex;
		align-items: center;
		justify-content: space-between;
		margin: 0 -8px;
		padding-top: calc(env(safe-area-inset-top) + 6px);
	}

	.icon-button {
		display: grid;
		place-items: center;
		width: 40px;
		height: 40px;
		padding: 0;
		border: 0;
		border-radius: 12px;
		background: transparent;
		color: var(--text);
	}

	.icon-button:disabled {
		opacity: 0.3;
	}

	@media (hover: hover) {
		.icon-button:hover:not(:disabled) {
			background: var(--hover);
		}
	}

	h1 {
		margin: 2px 4px 0;
		font-size: 34px;
		font-weight: 700;
		letter-spacing: -0.02em;
	}

	.caption {
		margin: 2px 4px 16px;
		color: var(--muted);
		font-size: 15px;
		font-variant-numeric: tabular-nums;
	}

	/* The four sets of mysteries, as iOS draws a segmented control, each with the days it is prayed. */
	.sets {
		display: grid;
		grid-template-columns: repeat(4, minmax(0, 1fr));
		gap: 2px;
		padding: 3px;
		border-radius: 12px;
		background: var(--segments);
	}

	.set {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 1px;
		min-width: 0;
		padding: 7px 2px 6px;
		border: 0;
		border-radius: 9px;
		background: transparent;
		color: var(--text);
	}

	.set.on {
		background: var(--segment-on);
		box-shadow: var(--shadow);
	}

	.set-name {
		max-width: 100%;
		overflow: hidden;
		font-size: 14px;
		font-weight: 600;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.set-days {
		color: var(--muted);
		font-size: 11px;
	}

	.section {
		margin-top: 28px;
	}

	.heading {
		margin: 0 4px 2px;
		color: var(--accent);
		font-size: 12px;
		font-weight: 700;
		letter-spacing: 0.1em;
		text-transform: uppercase;
	}

	h2 {
		margin: 0 4px 12px;
		font-family: var(--serif);
		font-size: 22px;
		font-weight: 600;
		line-height: 1.25;
		text-wrap: balance;
	}

	/* Read aloud before the prayers, by the leader or whoever they ask: nothing to tick. */
	.reading {
		margin-bottom: 12px;
		padding: 14px 16px 16px;
		border-left: 3px solid var(--accent);
		border-radius: 12px;
		background: var(--group);
	}

	.label {
		margin: 0 0 4px;
		color: var(--accent);
		font-size: 11px;
		font-weight: 700;
		letter-spacing: 0.1em;
		line-height: 16px;
		text-transform: uppercase;
	}

	.label + .text + .label {
		margin-top: 14px;
		padding-top: 14px;
		border-top: 1px solid var(--border);
	}

	.verses {
		margin-left: 4px;
		color: var(--muted);
		font-weight: 600;
		letter-spacing: 0.04em;
		text-transform: none;
	}

	.text {
		margin: 0;
		font-family: var(--serif);
		font-size: 19px;
		line-height: 1.5;
		overflow-wrap: break-word;
	}

	.group {
		margin: 0;
		padding: 0;
		overflow: clip;
		border-radius: 12px;
		background: var(--group);
		list-style: none;
	}

	.end {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 14px;
		margin-top: 32px;
		padding: 24px 16px;
		border-radius: 12px;
		background: var(--group);
		text-align: center;
	}

	.end-title {
		margin: 0;
		font-family: var(--serif);
		font-size: 22px;
		font-weight: 600;
	}

	.end-button {
		padding: 12px 22px;
		border: 0;
		border-radius: 12px;
		background: var(--accent);
		color: var(--on-accent);
		font-size: 17px;
		font-weight: 600;
	}
</style>
