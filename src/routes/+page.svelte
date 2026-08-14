<script lang="ts">
	import { goto } from '$app/navigation';
	import { base } from '$app/paths';
	import Check from '@lucide/svelte/icons/check';
	import Sun from '@lucide/svelte/icons/sun';
	import Moon from '@lucide/svelte/icons/moon';
	import { Button } from '$lib/components/ui/button';
	import { Checkbox } from '$lib/components/ui/checkbox';
	import { Switch } from '$lib/components/ui/switch';
	import Tex from '$lib/components/Math.svelte';
	import { quiz } from '$lib/state/quiz.svelte';
	import { settings } from '$lib/state/settings.svelte';
	import { banks, categoryLabels, type Category } from '$lib/formulas';
	import { cn } from '$lib/utils';

	const cards: { id: Category; symbol: string }[] = [
		{ id: 'integrals', symbol: String.raw`\displaystyle\int` },
		{ id: 'derivatives', symbol: String.raw`f'(x)` },
		{ id: 'trigonometry', symbol: String.raw`\triangle` }
	];

	function start() {
		quiz.start();
		if (quiz.phase === 'playing') goto(`${base}/quiz`);
	}
</script>

<Button
	variant="ghost"
	size="icon"
	aria-label="Toggle dark theme"
	onclick={() => settings.toggleTheme()}
	class="fixed top-3 left-3 z-10 sm:top-4 sm:left-4"
>
	{#if settings.theme === 'dark'}
		<Sun class="size-5" />
	{:else}
		<Moon class="size-5" />
	{/if}
</Button>

<div class="fixed top-3 right-3 z-10 flex items-center gap-2 sm:top-4 sm:right-4">
	<span
		class="text-sm font-medium"
		class:text-foreground={settings.notation === 'en'}
		class:text-muted-foreground={settings.notation !== 'en'}
	>
		tan
	</span>
	<Switch
		aria-label="Toggle notation"
		checked={settings.notation === 'ru'}
		onCheckedChange={(v) => (settings.notation = v ? 'ru' : 'en')}
	/>
	<span
		class="text-sm font-medium"
		class:text-foreground={settings.notation === 'ru'}
		class:text-muted-foreground={settings.notation !== 'ru'}
	>
		tg
	</span>
</div>

<main
	class="mx-auto flex min-h-screen max-w-3xl flex-col justify-center gap-6 px-3 py-6 sm:gap-8 sm:px-6 sm:py-12"
>
	<header class="space-y-2 text-center">
		<h1 class="text-4xl font-semibold tracking-tight">Formula Trainer</h1>
		<p class="text-muted-foreground">
			Drill the tables of integrals, derivatives, and trig identities.
		</p>
	</header>

	<section class="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
		{#each cards as { id, symbol }, i (id)}
			{@const selected = quiz.selected.has(id)}
			{@const isLast = i === cards.length - 1}
			<button
				type="button"
				aria-pressed={selected}
				onclick={() => quiz.toggle(id)}
				class={cn(
					'group relative flex flex-col items-stretch rounded-xl border-2 bg-card p-4 text-left transition-all',
					'ring-foreground/10 ring-1 hover:-translate-y-0.5 hover:shadow-md',
					isLast ? 'aspect-[2/1] col-span-2 sm:aspect-square sm:col-span-1' : 'aspect-square',
					selected ? 'border-primary shadow-sm' : 'border-transparent'
				)}
			>
				<div class="flex items-start justify-between">
					<span class="text-base font-medium">{categoryLabels[id]}</span>
					<span class="text-muted-foreground text-xs">
						{banks[id].length} formulas
					</span>
				</div>
				<div class="flex flex-1 items-center justify-center text-5xl sm:text-6xl">
					<Tex tex={symbol} />
				</div>
				<div
					class={cn(
						'bg-primary text-primary-foreground absolute right-3 bottom-3 grid size-6 place-items-center rounded-full transition-opacity',
						selected ? 'opacity-100' : 'opacity-0'
					)}
					aria-hidden="true"
				>
					<Check class="size-4" strokeWidth={3} />
				</div>
			</button>
		{/each}
	</section>

	<div class="space-y-3">
		<Button
			class="w-full"
			size="lg"
			disabled={quiz.selectedList.length === 0}
			onclick={start}
		>
			Start quiz
		</Button>
		<label class="flex items-center justify-center gap-2 text-sm font-medium select-none">
			<Checkbox
				checked={settings.failFast}
				onCheckedChange={(v) => (settings.failFast = v === true)}
			/>
			Restart on first mistake
		</label>
	</div>
</main>
