<script lang="ts">
	import katex from 'katex';
	import { settings, translateTex } from '$lib/state/settings.svelte';

	type Props = {
		tex: string;
		displayMode?: boolean;
		class?: string;
	};

	let { tex, displayMode = false, class: klass = '' }: Props = $props();

	const rendered = $derived(
		katex.renderToString(translateTex(tex, settings.notation), {
			displayMode,
			throwOnError: false,
			strict: 'ignore',
			output: 'html'
		})
	);
</script>

<span class={klass}>{@html rendered}</span>
