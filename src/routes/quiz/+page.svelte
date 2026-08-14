<script lang="ts">
	import { goto } from '$app/navigation';
	import { base } from '$app/paths';
	import { onMount } from 'svelte';
	import { Button } from '$lib/components/ui/button';
	import * as Card from '$lib/components/ui/card';
	import { Progress } from '$lib/components/ui/progress';
	import Tex from '$lib/components/Math.svelte';
	import { quiz } from '$lib/state/quiz.svelte';
	import { settings } from '$lib/state/settings.svelte';
	import { categoryLabels } from '$lib/formulas';
	import { cn } from '$lib/utils';

	onMount(() => {
		if (quiz.phase === 'setup') goto(base || '/');
	});

	function optionClasses(i: number): string {
		if (!quiz.answered) return 'border-input hover:bg-accent';
		const isCorrect = i === quiz.current?.correctIndex;
		const isPicked = i === quiz.picked;
		if (isCorrect) return 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/40';
		if (isPicked) return 'border-red-600 bg-red-50 dark:bg-red-950/40';
		return 'border-input opacity-60';
	}

	function finish() {
		quiz.reset();
		goto(base || '/');
	}
</script>

<main
	class="mx-auto flex min-h-screen max-w-2xl flex-col justify-center gap-4 px-3 py-6 sm:gap-6 sm:px-6 sm:py-10"
>
	{#if quiz.phase === 'playing' && quiz.current}
		{@const q = quiz.current}
		<header class="space-y-2">
			<div class="text-muted-foreground flex items-center justify-between text-sm">
				<span>Question {quiz.index + 1} / {quiz.total}</span>
				<span>{categoryLabels[q.category]}</span>
			</div>
			<Progress value={((quiz.index + (quiz.answered ? 1 : 0)) / quiz.total) * 100} />
		</header>

		<Card.Root>
			<Card.Header>
				<Card.Description>Which is the correct formula?</Card.Description>
				<Card.Title class="pt-2 text-center">
					<Tex tex={q.prompt} displayMode />
				</Card.Title>
			</Card.Header>
			<Card.Content class="grid grid-cols-1 gap-3 sm:grid-cols-2">
				{#each q.options as opt, i (i)}
					<button
						type="button"
						disabled={quiz.answered}
						onclick={() => quiz.pick(i)}
						class={cn(
							'flex min-h-20 items-center justify-center rounded-md border-2 p-3 text-center text-lg transition-colors sm:min-h-24',
							'disabled:cursor-default',
							optionClasses(i)
						)}
					>
						<Tex tex={opt} displayMode />
					</button>
				{/each}
			</Card.Content>
			<Card.Footer class="flex justify-end">
				{#if settings.failFast && quiz.answered && quiz.picked !== quiz.current?.correctIndex}
					<Button size="lg" variant="destructive" onclick={() => quiz.start()}>
						Restart
					</Button>
				{:else}
					<Button size="lg" disabled={!quiz.answered} onclick={() => quiz.next()}>
						{quiz.index + 1 === quiz.total ? 'See results' : 'Next question'}
					</Button>
				{/if}
			</Card.Footer>
		</Card.Root>
	{:else if quiz.phase === 'finished'}
		<div class="flex flex-1 items-center justify-center">
			<Card.Root class="w-full">
				<Card.Header class="text-center">
					<Card.Description>Quiz complete</Card.Description>
					<Card.Title class="text-3xl">
						{quiz.score} / {quiz.total}
					</Card.Title>
				</Card.Header>
				<Card.Content class="text-muted-foreground text-center">
					{@const pct = Math.round((quiz.score / quiz.total) * 100)}
					You got {pct}% correct.
				</Card.Content>
				<Card.Footer class="justify-center">
					<Button size="lg" onclick={finish}>Back to start</Button>
				</Card.Footer>
			</Card.Root>
		</div>
	{/if}
</main>
