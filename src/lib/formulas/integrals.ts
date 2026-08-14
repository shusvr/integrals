import type { Formula } from './types';

export const integrals: Formula[] = [
	{
		prompt: String.raw`\int u^{\alpha}\,du \;=\; ?\quad(\alpha \neq -1)`,
		correct: String.raw`\dfrac{u^{\alpha+1}}{\alpha+1} + C`,
		distractors: [
			String.raw`\dfrac{u^{\alpha-1}}{\alpha-1} + C`,
			String.raw`\alpha\, u^{\alpha-1} + C`,
			String.raw`\dfrac{u^{\alpha}}{\alpha} + C`
		]
	},
	{
		prompt: String.raw`\int \dfrac{du}{u} \;=\; ?`,
		correct: String.raw`\ln|u| + C`,
		distractors: [
			String.raw`-\dfrac{1}{u^{2}} + C`,
			String.raw`\dfrac{1}{u} + C`,
			String.raw`\ln(u) + C`
		]
	},
	{
		prompt: String.raw`\int e^{u}\,du \;=\; ?`,
		correct: String.raw`e^{u} + C`,
		distractors: [
			String.raw`\dfrac{e^{u}}{u} + C`,
			String.raw`u\,e^{u-1} + C`,
			String.raw`e^{u+1} + C`
		]
	},
	{
		prompt: String.raw`\int a^{u}\,du \;=\; ?\quad(a>0,\ a\neq 1)`,
		correct: String.raw`\dfrac{a^{u}}{\ln a} + C`,
		distractors: [
			String.raw`a^{u}\ln a + C`,
			String.raw`\dfrac{a^{u+1}}{u+1} + C`,
			String.raw`u\,a^{u-1} + C`
		]
	},
	{
		prompt: String.raw`\int \sin u\,du \;=\; ?`,
		correct: String.raw`-\cos u + C`,
		distractors: [
			String.raw`\cos u + C`,
			String.raw`-\sin u + C`,
			String.raw`\sin u + C`
		]
	},
	{
		prompt: String.raw`\int \cos u\,du \;=\; ?`,
		correct: String.raw`\sin u + C`,
		distractors: [
			String.raw`-\sin u + C`,
			String.raw`\cos u + C`,
			String.raw`-\cos u + C`
		]
	},
	{
		prompt: String.raw`\int \dfrac{du}{\sin^{2} u} \;=\; ?`,
		correct: String.raw`-\operatorname{ctg} u + C`,
		distractors: [
			String.raw`\operatorname{ctg} u + C`,
			String.raw`\operatorname{tg} u + C`,
			String.raw`-\operatorname{tg} u + C`
		]
	},
	{
		prompt: String.raw`\int \dfrac{du}{\cos^{2} u} \;=\; ?`,
		correct: String.raw`\operatorname{tg} u + C`,
		distractors: [
			String.raw`-\operatorname{tg} u + C`,
			String.raw`\operatorname{ctg} u + C`,
			String.raw`-\operatorname{ctg} u + C`
		]
	},
	{
		prompt: String.raw`\int \dfrac{du}{\sin u} \;=\; ?`,
		correct: String.raw`\ln\!\left|\operatorname{tg}\dfrac{u}{2}\right| + C`,
		distractors: [
			String.raw`\ln|\sin u| + C`,
			String.raw`-\ln|\cos u| + C`,
			String.raw`\ln\!\left|\operatorname{ctg}\dfrac{u}{2}\right| + C`
		]
	},
	{
		prompt: String.raw`\int \dfrac{du}{\cos u} \;=\; ?`,
		correct: String.raw`\ln\!\left|\operatorname{tg}\!\left(\dfrac{u}{2}+\dfrac{\pi}{4}\right)\right| + C`,
		distractors: [
			String.raw`\ln|\cos u| + C`,
			String.raw`\ln\!\left|\operatorname{tg}\dfrac{u}{2}\right| + C`,
			String.raw`\ln\!\left|\operatorname{ctg}\!\left(\dfrac{u}{2}-\dfrac{\pi}{4}\right)\right| + C`
		]
	},
	{
		prompt: String.raw`\int \operatorname{tg} u\,du \;=\; ?`,
		correct: String.raw`-\ln|\cos u| + C`,
		distractors: [
			String.raw`\ln|\cos u| + C`,
			String.raw`\ln|\sin u| + C`,
			String.raw`\dfrac{\operatorname{tg}^{2} u}{2} + C`
		]
	},
	{
		prompt: String.raw`\int \operatorname{ctg} u\,du \;=\; ?`,
		correct: String.raw`\ln|\sin u| + C`,
		distractors: [
			String.raw`-\ln|\sin u| + C`,
			String.raw`-\ln|\cos u| + C`,
			String.raw`\dfrac{\operatorname{ctg}^{2} u}{2} + C`
		]
	},
	{
		prompt: String.raw`\int \dfrac{du}{u^{2}+a^{2}} \;=\; ?`,
		correct: String.raw`\dfrac{1}{a}\operatorname{arctg}\dfrac{u}{a} + C`,
		distractors: [
			String.raw`\operatorname{arctg}\dfrac{u}{a} + C`,
			String.raw`\dfrac{1}{a}\ln\!\left|\dfrac{u-a}{u+a}\right| + C`,
			String.raw`\dfrac{1}{a^{2}}\operatorname{arctg}\dfrac{u}{a} + C`
		]
	},
	{
		prompt: String.raw`\int \dfrac{du}{u^{2}-a^{2}} \;=\; ?`,
		correct: String.raw`\dfrac{1}{2a}\ln\!\left|\dfrac{u-a}{u+a}\right| + C`,
		distractors: [
			String.raw`\dfrac{1}{a}\operatorname{arctg}\dfrac{u}{a} + C`,
			String.raw`\dfrac{1}{2a}\ln\!\left|\dfrac{u+a}{u-a}\right| + C`,
			String.raw`\dfrac{1}{a}\ln\!\left|\dfrac{u-a}{u+a}\right| + C`
		]
	},
	{
		prompt: String.raw`\int \dfrac{du}{\sqrt{a^{2}-u^{2}}} \;=\; ?`,
		correct: String.raw`\arcsin\dfrac{u}{a} + C`,
		distractors: [
			String.raw`\dfrac{1}{a}\arcsin\dfrac{u}{a} + C`,
			String.raw`-\arcsin\dfrac{u}{a} + C`,
			String.raw`\operatorname{arctg}\dfrac{u}{a} + C`
		]
	},
	{
		prompt: String.raw`\int \dfrac{du}{\sqrt{u^{2}\pm a^{2}}} \;=\; ?`,
		correct: String.raw`\ln\!\left|u + \sqrt{u^{2}\pm a^{2}}\right| + C`,
		distractors: [
			String.raw`\arcsin\dfrac{u}{a} + C`,
			String.raw`\dfrac{1}{a}\ln\!\left|u + \sqrt{u^{2}\pm a^{2}}\right| + C`,
			String.raw`\sqrt{u^{2}\pm a^{2}} + C`
		]
	},
	{
		prompt: String.raw`\int \operatorname{ch} u\,du \;=\; ?`,
		correct: String.raw`\operatorname{sh} u + C`,
		distractors: [
			String.raw`-\operatorname{sh} u + C`,
			String.raw`\operatorname{ch} u + C`,
			String.raw`-\operatorname{ch} u + C`
		]
	},
	{
		prompt: String.raw`\int \operatorname{sh} u\,du \;=\; ?`,
		correct: String.raw`\operatorname{ch} u + C`,
		distractors: [
			String.raw`-\operatorname{ch} u + C`,
			String.raw`\operatorname{sh} u + C`,
			String.raw`-\operatorname{sh} u + C`
		]
	},
	{
		prompt: String.raw`\int \dfrac{du}{\operatorname{ch}^{2} u} \;=\; ?`,
		correct: String.raw`\operatorname{th} u + C`,
		distractors: [
			String.raw`-\operatorname{th} u + C`,
			String.raw`\operatorname{cth} u + C`,
			String.raw`-\operatorname{cth} u + C`
		]
	},
	{
		prompt: String.raw`\int \dfrac{du}{\operatorname{sh}^{2} u} \;=\; ?`,
		correct: String.raw`-\operatorname{cth} u + C`,
		distractors: [
			String.raw`\operatorname{cth} u + C`,
			String.raw`\operatorname{th} u + C`,
			String.raw`-\operatorname{th} u + C`
		]
	}
];
