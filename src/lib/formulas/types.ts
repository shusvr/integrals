export type Category = 'integrals' | 'derivatives' | 'trigonometry';

export type Formula = {
	prompt: string;
	correct: string;
	distractors: string[];
};

export type Question = Formula & {
	category: Category;
	options: string[];
	correctIndex: number;
};
