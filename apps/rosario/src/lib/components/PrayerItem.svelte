<script lang="ts">
	// One prayer: the leader's half with the box they tick, and the people's half below it with none,
	// since nobody ticks what everybody else says. What all say together is the leader's too, and keeps
	// its box.
	import type { Prayer } from '$lib/prayers';
	import Icon from './Icon.svelte';

	let {
		prayer,
		section,
		done,
		ontoggle
	}: {
		prayer: Prayer;
		/** «Primer misterio gozoso»: one Avemaría is told from the other forty-nine by where it is. */
		section: string;
		done: boolean;
		ontoggle: () => void;
	} = $props();
</script>

<li class="prayer" class:done class:short={!prayer.leader && !prayer.litany}>
	<label>
		<input type="checkbox" checked={done} onchange={ontoggle} aria-label="{prayer.name}, {section}" />
		<span class="box" aria-hidden="true"><Icon name="check" size={15} stroke={3} /></span>
		<span class="body">
			<span class="title">{prayer.title}</span>
			{#if prayer.note}
				<span class="note">{prayer.note}</span>
			{/if}
			{#if prayer.leader}
				<span class="who leader">{prayer.together ? 'Todos' : 'Monitor'}</span>
				<span class="words">{prayer.leader}</span>
			{/if}
		</span>
	</label>

	{#if prayer.people}
		<div class="people">
			<span class="who">Pueblo</span>
			<p class="words">{prayer.people}</p>
		</div>
	{/if}

	<!-- Outside the label: a tap anywhere in fifty lines read aloud should not untick it. -->
	{#if prayer.litany}
		<div class="litany">
			<span class="who leader">Monitor</span>
			{#each prayer.litany as group, index (index)}
				{#if group.lines.length > 1}
					<!-- Said once, before the run: the people answer every line of it the same way. -->
					<p class="each">A cada invocación, el pueblo responde: <em>{group.response}</em></p>
					{#each group.lines as line, at (at)}
						<p class="words call">{line}</p>
					{/each}
				{:else}
					<p class="words call">{group.lines[0]}</p>
					<p class="answer"><span class="who">Pueblo</span> <span class="words">{group.response}</span></p>
				{/if}
			{/each}
		</div>
	{/if}
</li>

<style>
	/* Its own formatting context: otherwise the people's bottom margin escapes the last prayer of a card,
	   and their tint touches the card's edge. */
	.prayer {
		display: flow-root;
	}

	.prayer:not(:first-child) {
		border-top: 1px solid var(--border);
	}

	label {
		position: relative;
		display: flex;
		align-items: flex-start;
		gap: 12px;
		padding: 14px 16px;
		cursor: pointer;
	}

	.short label {
		padding-block: 12px;
	}

	label:active {
		background: var(--hover);
	}

	/* The real checkbox stays for keyboards and screen readers; `.box` is what is seen. */
	input {
		position: absolute;
		width: 1px;
		height: 1px;
		margin: 0;
		opacity: 0;
		pointer-events: none;
	}

	.box {
		display: grid;
		flex: none;
		place-items: center;
		width: 24px;
		height: 24px;
		border: 2px solid var(--faint);
		border-radius: 7px;
		color: transparent;
		transition:
			background 0.15s,
			border-color 0.15s;
	}

	input:checked + .box {
		border-color: var(--accent);
		background: var(--accent);
		color: var(--on-accent);
	}

	input:focus-visible + .box {
		outline: 2px solid var(--accent);
		outline-offset: 2px;
	}

	.body {
		display: flex;
		flex: 1;
		flex-direction: column;
		min-width: 0;
	}

	.title {
		font-size: 17px;
		font-weight: 600;
		line-height: 24px;
	}

	.who {
		display: block;
		margin-bottom: 2px;
		color: var(--muted);
		font-size: 11px;
		font-weight: 700;
		letter-spacing: 0.1em;
		line-height: 16px;
		text-transform: uppercase;
	}

	.who.leader {
		margin-top: 8px;
		color: var(--accent);
	}

	.note {
		color: var(--muted);
		font-size: 15px;
		line-height: 20px;
	}

	/* Large and in a book's type: it is read aloud, from a phone held at arm's length. */
	.words {
		margin: 0;
		font-family: var(--serif);
		font-size: 19px;
		line-height: 1.5;
		overflow-wrap: break-word;
	}

	/* On a tint of its own, its words lined up with the leader's above. */
	.people {
		margin: -2px 16px 14px 40px;
		padding: 10px 12px 12px;
		border-radius: 10px;
		background: var(--people);
	}

	/* Under the leader's words, where a box would be. */
	.litany {
		padding: 0 16px 16px 52px;
	}

	.litany .who.leader {
		margin-top: -6px;
	}

	.call {
		margin-top: 4px;
	}

	.answer {
		display: flex;
		align-items: baseline;
		gap: 10px;
		margin: 4px 0 10px;
		padding: 6px 12px 8px;
		border-radius: 10px;
		background: var(--people);
	}

	.answer .who {
		flex: none;
		margin: 0;
	}

	.each {
		margin: 12px 0 6px;
		color: var(--muted);
		font-size: 15px;
		line-height: 1.4;
	}

	.each em {
		color: var(--text);
		font-family: var(--serif);
		font-size: 17px;
	}

	/* What was already prayed steps back, so the eye finds where the rosary is. */
	.done .title {
		color: var(--muted);
	}

	.done .words {
		opacity: 0.45;
	}

	.words,
	.title {
		transition:
			opacity 0.15s,
			color 0.15s;
	}
</style>
