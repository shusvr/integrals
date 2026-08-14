import { buildQuiz, type Category, type Question } from '$lib/formulas';

type Phase = 'setup' | 'playing' | 'finished';

const CATEGORIES: readonly Category[] = ['integrals', 'derivatives', 'trigonometry'];
const SELECTED_KEY = 'formula-trainer:selected';

function loadSelected(): Set<Category> {
	if (typeof localStorage === 'undefined') return new Set(['integrals']);
	const raw = localStorage.getItem(SELECTED_KEY);
	if (!raw) return new Set(['integrals']);
	try {
		const parsed: unknown = JSON.parse(raw);
		if (!Array.isArray(parsed)) return new Set(['integrals']);
		const valid = parsed.filter((v): v is Category => CATEGORIES.includes(v as Category));
		return new Set(valid);
	} catch {
		return new Set(['integrals']);
	}
}

function createQuizState() {
	let selected = $state<Set<Category>>(loadSelected());

	if (typeof window !== 'undefined') {
		$effect.root(() => {
			$effect(() => {
				localStorage.setItem(SELECTED_KEY, JSON.stringify(Array.from(selected)));
			});
		});
	}
	let phase = $state<Phase>('setup');
	let questions = $state<Question[]>([]);
	let index = $state(0);
	let score = $state(0);
	let answered = $state(false);
	let picked = $state<number | null>(null);

	return {
		get selected() {
			return selected;
		},
		get selectedList(): Category[] {
			return Array.from(selected);
		},
		toggle(cat: Category) {
			const next = new Set(selected);
			if (next.has(cat)) next.delete(cat);
			else next.add(cat);
			selected = next;
		},
		get phase() {
			return phase;
		},
		get questions() {
			return questions;
		},
		get current(): Question | undefined {
			return questions[index];
		},
		get index() {
			return index;
		},
		get total() {
			return questions.length;
		},
		get score() {
			return score;
		},
		get answered() {
			return answered;
		},
		get picked() {
			return picked;
		},
		start() {
			const cats = Array.from(selected);
			if (cats.length === 0) return;
			questions = buildQuiz(cats);
			index = 0;
			score = 0;
			answered = false;
			picked = null;
			phase = 'playing';
		},
		pick(option: number) {
			if (answered) return;
			picked = option;
			answered = true;
			if (option === questions[index].correctIndex) score += 1;
		},
		next() {
			if (!answered) return;
			if (index + 1 >= questions.length) {
				phase = 'finished';
				return;
			}
			index += 1;
			answered = false;
			picked = null;
		},
		reset() {
			phase = 'setup';
			questions = [];
			index = 0;
			score = 0;
			answered = false;
			picked = null;
		}
	};
}

export const quiz = createQuizState();
