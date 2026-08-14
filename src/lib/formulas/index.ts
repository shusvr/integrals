import { integrals } from './integrals';
import { derivatives } from './derivatives';
import { trigonometry } from './trigonometry';
import type { Category, Formula, Question } from './types';

export type { Category, Formula, Question };

export const banks: Record<Category, Formula[]> = {
	integrals,
	derivatives,
	trigonometry
};

export const categoryLabels: Record<Category, string> = {
	integrals: 'Integrals',
	derivatives: 'Derivatives',
	trigonometry: 'Trigonometry'
};

function shuffle<T>(arr: T[]): T[] {
	const a = arr.slice();
	for (let i = a.length - 1; i > 0; i--) {
		const j = Math.floor(Math.random() * (i + 1));
		[a[i], a[j]] = [a[j], a[i]];
	}
	return a;
}

export function buildQuiz(selected: Category[]): Question[] {
	const pool: Question[] = [];
	for (const cat of selected) {
		for (const f of banks[cat]) {
			const options = shuffle([f.correct, ...f.distractors]);
			pool.push({
				...f,
				category: cat,
				options,
				correctIndex: options.indexOf(f.correct)
			});
		}
	}
	return shuffle(pool);
}
