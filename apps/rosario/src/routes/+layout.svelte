<script lang="ts">
	import '../app.css';
	import icon from '../../icon.svg';
	import { Account } from '@leo-os/shared';
	import { rosary } from '$lib/rosary.svelte';

	let { children } = $props();

	async function load() {
		// The rosary that was under way goes on from where it was, unless it was hours ago.
		rosary.restore();
	}
</script>

<svelte:head>
	<link rel="icon" type="image/svg+xml" href={icon} />
</svelte:head>

<Account {load}>
	{@render children()}
</Account>
