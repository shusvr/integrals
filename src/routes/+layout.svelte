<script lang="ts">
	import '../app.css';
	import 'katex/dist/katex.min.css';
	import favicon from '$lib/assets/favicon.svg';
	import { settings } from '$lib/state/settings.svelte';

	let { children } = $props();

	$effect(() => {
		document.documentElement.classList.toggle('dark', settings.theme === 'dark');
	});
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<title>Formula Trainer</title>
</svelte:head>

<div class="bg-background text-foreground min-h-screen">
	{@render children()}
</div>
