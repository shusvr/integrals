import type { Formula } from './types';

export const trigonometry: Formula[] = [
	{
		prompt: String.raw`\sin^{2} x + \cos^{2} x \;=\; ?`,
		correct: String.raw`1`,
		distractors: [String.raw`2`, String.raw`\sin 2x`, String.raw`\cos 2x`]
	},
	{
		prompt: String.raw`\operatorname{tg} x \;=\; ?`,
		correct: String.raw`\dfrac{\sin x}{\cos x}`,
		distractors: [
			String.raw`\dfrac{\cos x}{\sin x}`,
			String.raw`\dfrac{1}{\cos x}`,
			String.raw`\dfrac{1}{\sin x}`
		]
	},
	{
		prompt: String.raw`\operatorname{ctg} x \;=\; ?`,
		correct: String.raw`\dfrac{\cos x}{\sin x}`,
		distractors: [
			String.raw`\dfrac{\sin x}{\cos x}`,
			String.raw`\dfrac{1}{\sin x}`,
			String.raw`\dfrac{1}{\cos x}`
		]
	},
	{
		prompt: String.raw`1 + \operatorname{tg}^{2} x \;=\; ?`,
		correct: String.raw`\dfrac{1}{\cos^{2} x}`,
		distractors: [
			String.raw`\dfrac{1}{\sin^{2} x}`,
			String.raw`\cos^{2} x`,
			String.raw`1 - \operatorname{tg}^{2} x`
		]
	},
	{
		prompt: String.raw`1 + \operatorname{ctg}^{2} x \;=\; ?`,
		correct: String.raw`\dfrac{1}{\sin^{2} x}`,
		distractors: [
			String.raw`\dfrac{1}{\cos^{2} x}`,
			String.raw`\sin^{2} x`,
			String.raw`\operatorname{ctg}^{2} x - 1`
		]
	},
	{
		prompt: String.raw`\sin 2x \;=\; ?`,
		correct: String.raw`2\sin x\cos x`,
		distractors: [
			String.raw`\sin^{2} x - \cos^{2} x`,
			String.raw`2\cos^{2} x - 1`,
			String.raw`\cos^{2} x - \sin^{2} x`
		]
	},
	{
		prompt: String.raw`\cos 2x \;=\; ?`,
		correct: String.raw`\cos^{2} x - \sin^{2} x`,
		distractors: [
			String.raw`\sin^{2} x - \cos^{2} x`,
			String.raw`2\sin x\cos x`,
			String.raw`1 + 2\sin^{2} x`
		]
	},
	{
		prompt: String.raw`\cos 2x \;=\; ?\quad\text{(in terms of }\sin x\text{)}`,
		correct: String.raw`1 - 2\sin^{2} x`,
		distractors: [
			String.raw`2\sin^{2} x - 1`,
			String.raw`1 + 2\sin^{2} x`,
			String.raw`2\sin^{2} x + 1`
		]
	},
	{
		prompt: String.raw`\cos 2x \;=\; ?\quad\text{(in terms of }\cos x\text{)}`,
		correct: String.raw`2\cos^{2} x - 1`,
		distractors: [
			String.raw`1 - 2\cos^{2} x`,
			String.raw`1 + 2\cos^{2} x`,
			String.raw`2\cos^{2} x + 1`
		]
	},
	{
		prompt: String.raw`\sin(x+y) \;=\; ?`,
		correct: String.raw`\sin x\cos y + \cos x\sin y`,
		distractors: [
			String.raw`\sin x\cos y - \cos x\sin y`,
			String.raw`\cos x\cos y - \sin x\sin y`,
			String.raw`\cos x\cos y + \sin x\sin y`
		]
	},
	{
		prompt: String.raw`\sin(x-y) \;=\; ?`,
		correct: String.raw`\sin x\cos y - \cos x\sin y`,
		distractors: [
			String.raw`\sin x\cos y + \cos x\sin y`,
			String.raw`\cos x\cos y - \sin x\sin y`,
			String.raw`\cos x\cos y + \sin x\sin y`
		]
	},
	{
		prompt: String.raw`\cos(x+y) \;=\; ?`,
		correct: String.raw`\cos x\cos y - \sin x\sin y`,
		distractors: [
			String.raw`\cos x\cos y + \sin x\sin y`,
			String.raw`\sin x\cos y + \cos x\sin y`,
			String.raw`\sin x\cos y - \cos x\sin y`
		]
	},
	{
		prompt: String.raw`\cos(x-y) \;=\; ?`,
		correct: String.raw`\cos x\cos y + \sin x\sin y`,
		distractors: [
			String.raw`\cos x\cos y - \sin x\sin y`,
			String.raw`\sin x\cos y + \cos x\sin y`,
			String.raw`\sin x\cos y - \cos x\sin y`
		]
	},
	{
		prompt: String.raw`\operatorname{tg}(x+y) \;=\; ?`,
		correct: String.raw`\dfrac{\operatorname{tg} x + \operatorname{tg} y}{1 - \operatorname{tg} x\operatorname{tg} y}`,
		distractors: [
			String.raw`\dfrac{\operatorname{tg} x - \operatorname{tg} y}{1 + \operatorname{tg} x\operatorname{tg} y}`,
			String.raw`\dfrac{\operatorname{tg} x + \operatorname{tg} y}{1 + \operatorname{tg} x\operatorname{tg} y}`,
			String.raw`\operatorname{tg} x + \operatorname{tg} y`
		]
	},
	{
		prompt: String.raw`\operatorname{tg}(x-y) \;=\; ?`,
		correct: String.raw`\dfrac{\operatorname{tg} x - \operatorname{tg} y}{1 + \operatorname{tg} x\operatorname{tg} y}`,
		distractors: [
			String.raw`\dfrac{\operatorname{tg} x + \operatorname{tg} y}{1 - \operatorname{tg} x\operatorname{tg} y}`,
			String.raw`\dfrac{\operatorname{tg} x - \operatorname{tg} y}{1 - \operatorname{tg} x\operatorname{tg} y}`,
			String.raw`\operatorname{tg} x - \operatorname{tg} y`
		]
	},
	{
		prompt: String.raw`\sin^{2} x \;=\; ?`,
		correct: String.raw`\dfrac{1 - \cos 2x}{2}`,
		distractors: [
			String.raw`\dfrac{1 + \cos 2x}{2}`,
			String.raw`\dfrac{\cos 2x - 1}{2}`,
			String.raw`\dfrac{\sin 2x}{2}`
		]
	},
	{
		prompt: String.raw`\cos^{2} x \;=\; ?`,
		correct: String.raw`\dfrac{1 + \cos 2x}{2}`,
		distractors: [
			String.raw`\dfrac{1 - \cos 2x}{2}`,
			String.raw`\dfrac{\cos 2x - 1}{2}`,
			String.raw`\dfrac{\sin 2x}{2}`
		]
	}
];
