import type { Formula } from './types';

export const derivatives: Formula[] = [
	{
		prompt: String.raw`(c)' \;=\; ?\quad(c\in\mathbb{R})`,
		correct: String.raw`0`,
		distractors: [String.raw`1`, String.raw`c`, String.raw`cx`]
	},
	{
		prompt: String.raw`(x)' \;=\; ?`,
		correct: String.raw`1`,
		distractors: [String.raw`0`, String.raw`x`, String.raw`\dfrac{x^{2}}{2}`]
	},
	{
		prompt: String.raw`\bigl(x^{n}\bigr)' \;=\; ?`,
		correct: String.raw`n\,x^{n-1}`,
		distractors: [
			String.raw`\dfrac{x^{n+1}}{n+1}`,
			String.raw`n\,x^{n+1}`,
			String.raw`x^{n-1}`
		]
	},
	{
		prompt: String.raw`\bigl(\sqrt{x}\bigr)' \;=\; ?`,
		correct: String.raw`\dfrac{1}{2\sqrt{x}}`,
		distractors: [
			String.raw`\dfrac{1}{\sqrt{x}}`,
			String.raw`-\dfrac{1}{2\sqrt{x}}`,
			String.raw`2\sqrt{x}`
		]
	},
	{
		prompt: String.raw`\left(\dfrac{1}{x}\right)' \;=\; ?`,
		correct: String.raw`-\dfrac{1}{x^{2}}`,
		distractors: [
			String.raw`\dfrac{1}{x^{2}}`,
			String.raw`\ln|x|`,
			String.raw`-\dfrac{1}{x}`
		]
	},
	{
		prompt: String.raw`\bigl(e^{x}\bigr)' \;=\; ?`,
		correct: String.raw`e^{x}`,
		distractors: [
			String.raw`x\,e^{x-1}`,
			String.raw`\dfrac{e^{x}}{x}`,
			String.raw`e^{x-1}`
		]
	},
	{
		prompt: String.raw`\bigl(a^{x}\bigr)' \;=\; ?\quad(a>0,\ a\neq 1)`,
		correct: String.raw`a^{x}\ln a`,
		distractors: [
			String.raw`\dfrac{a^{x}}{\ln a}`,
			String.raw`x\,a^{x-1}`,
			String.raw`a^{x}`
		]
	},
	{
		prompt: String.raw`(\ln x)' \;=\; ?`,
		correct: String.raw`\dfrac{1}{x}`,
		distractors: [
			String.raw`-\dfrac{1}{x}`,
			String.raw`\dfrac{1}{x\ln x}`,
			String.raw`\ln|x|`
		]
	},
	{
		prompt: String.raw`(\log_{a} x)' \;=\; ?\quad(a>0,\ a\neq 1)`,
		correct: String.raw`\dfrac{1}{x\ln a}`,
		distractors: [
			String.raw`\dfrac{\ln a}{x}`,
			String.raw`\dfrac{1}{x}`,
			String.raw`\dfrac{1}{a\ln x}`
		]
	},
	{
		prompt: String.raw`(\sin x)' \;=\; ?`,
		correct: String.raw`\cos x`,
		distractors: [String.raw`-\cos x`, String.raw`-\sin x`, String.raw`\sin x`]
	},
	{
		prompt: String.raw`(\cos x)' \;=\; ?`,
		correct: String.raw`-\sin x`,
		distractors: [String.raw`\sin x`, String.raw`\cos x`, String.raw`-\cos x`]
	},
	{
		prompt: String.raw`(\operatorname{tg} x)' \;=\; ?`,
		correct: String.raw`\dfrac{1}{\cos^{2} x}`,
		distractors: [
			String.raw`-\dfrac{1}{\sin^{2} x}`,
			String.raw`\dfrac{1}{\sin^{2} x}`,
			String.raw`\operatorname{tg}^{2} x`
		]
	},
	{
		prompt: String.raw`(\operatorname{ctg} x)' \;=\; ?`,
		correct: String.raw`-\dfrac{1}{\sin^{2} x}`,
		distractors: [
			String.raw`\dfrac{1}{\sin^{2} x}`,
			String.raw`-\dfrac{1}{\cos^{2} x}`,
			String.raw`\dfrac{1}{\cos^{2} x}`
		]
	},
	{
		prompt: String.raw`(\arcsin x)' \;=\; ?`,
		correct: String.raw`\dfrac{1}{\sqrt{1-x^{2}}}`,
		distractors: [
			String.raw`-\dfrac{1}{\sqrt{1-x^{2}}}`,
			String.raw`\dfrac{1}{1+x^{2}}`,
			String.raw`\dfrac{1}{\sqrt{1+x^{2}}}`
		]
	},
	{
		prompt: String.raw`(\arccos x)' \;=\; ?`,
		correct: String.raw`-\dfrac{1}{\sqrt{1-x^{2}}}`,
		distractors: [
			String.raw`\dfrac{1}{\sqrt{1-x^{2}}}`,
			String.raw`-\dfrac{1}{1+x^{2}}`,
			String.raw`-\dfrac{1}{\sqrt{1+x^{2}}}`
		]
	},
	{
		prompt: String.raw`(\operatorname{arctg} x)' \;=\; ?`,
		correct: String.raw`\dfrac{1}{1+x^{2}}`,
		distractors: [
			String.raw`-\dfrac{1}{1+x^{2}}`,
			String.raw`\dfrac{1}{1-x^{2}}`,
			String.raw`\dfrac{1}{\sqrt{1+x^{2}}}`
		]
	},
	{
		prompt: String.raw`(\operatorname{arcctg} x)' \;=\; ?`,
		correct: String.raw`-\dfrac{1}{1+x^{2}}`,
		distractors: [
			String.raw`\dfrac{1}{1+x^{2}}`,
			String.raw`-\dfrac{1}{1-x^{2}}`,
			String.raw`-\dfrac{1}{\sqrt{1+x^{2}}}`
		]
	},
	{
		prompt: String.raw`(\operatorname{sh} x)' \;=\; ?`,
		correct: String.raw`\operatorname{ch} x`,
		distractors: [
			String.raw`-\operatorname{ch} x`,
			String.raw`\operatorname{sh} x`,
			String.raw`-\operatorname{sh} x`
		]
	},
	{
		prompt: String.raw`(\operatorname{ch} x)' \;=\; ?`,
		correct: String.raw`\operatorname{sh} x`,
		distractors: [
			String.raw`-\operatorname{sh} x`,
			String.raw`\operatorname{ch} x`,
			String.raw`-\operatorname{ch} x`
		]
	},
	{
		prompt: String.raw`(\operatorname{th} x)' \;=\; ?`,
		correct: String.raw`\dfrac{1}{\operatorname{ch}^{2} x}`,
		distractors: [
			String.raw`-\dfrac{1}{\operatorname{ch}^{2} x}`,
			String.raw`\dfrac{1}{\operatorname{sh}^{2} x}`,
			String.raw`-\dfrac{1}{\operatorname{sh}^{2} x}`
		]
	},
	{
		prompt: String.raw`(\operatorname{cth} x)' \;=\; ?`,
		correct: String.raw`-\dfrac{1}{\operatorname{sh}^{2} x}`,
		distractors: [
			String.raw`\dfrac{1}{\operatorname{sh}^{2} x}`,
			String.raw`-\dfrac{1}{\operatorname{ch}^{2} x}`,
			String.raw`\dfrac{1}{\operatorname{ch}^{2} x}`
		]
	}
];
