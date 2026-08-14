export type Notation = 'ru' | 'en';
export type Theme = 'light' | 'dark';

const RU_TO_EN: Record<string, string> = {
	'\\operatorname{arctg}': '\\arctan',
	'\\operatorname{arcctg}': '\\operatorname{arccot}',
	'\\operatorname{tg}': '\\tan',
	'\\operatorname{ctg}': '\\cot',
	'\\operatorname{sh}': '\\sinh',
	'\\operatorname{ch}': '\\cosh',
	'\\operatorname{th}': '\\tanh',
	'\\operatorname{cth}': '\\coth'
};

// Longest keys first so \operatorname{arctg} matches before \operatorname{tg}.
const RU_KEYS = Object.keys(RU_TO_EN).sort((a, b) => b.length - a.length);

// Languages whose local math tradition uses tg/ctg/sh/ch notation.
const RU_TRADITION = /^(ru|uk|be|kk|ky|hy|ka|az|mo|mn|tg|uz)\b/i;

function detectNotation(): Notation {
	if (typeof navigator === 'undefined') return 'en';
	const langs = navigator.languages?.length ? navigator.languages : [navigator.language];
	for (const l of langs) {
		if (!l) continue;
		if (RU_TRADITION.test(l)) return 'ru';
		if (/^[a-z]{2,3}\b/i.test(l)) return 'en';
	}
	return 'en';
}

function detectTheme(): Theme {
	if (typeof window === 'undefined' || !window.matchMedia) return 'light';
	return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

const NOTATION_KEY = 'formula-trainer:notation';
const THEME_KEY = 'formula-trainer:theme';
const FAIL_FAST_KEY = 'formula-trainer:fail-fast';

function load<T extends string>(key: string, allowed: readonly T[], fallback: T): T {
	if (typeof localStorage === 'undefined') return fallback;
	const v = localStorage.getItem(key);
	return v && (allowed as readonly string[]).includes(v) ? (v as T) : fallback;
}

function loadBool(key: string, fallback: boolean): boolean {
	if (typeof localStorage === 'undefined') return fallback;
	const v = localStorage.getItem(key);
	if (v === '1') return true;
	if (v === '0') return false;
	return fallback;
}

function save(key: string, value: string) {
	if (typeof localStorage === 'undefined') return;
	localStorage.setItem(key, value);
}

function createSettings() {
	let notation = $state<Notation>(load(NOTATION_KEY, ['ru', 'en'] as const, detectNotation()));
	let theme = $state<Theme>(load(THEME_KEY, ['light', 'dark'] as const, detectTheme()));
	let failFast = $state<boolean>(loadBool(FAIL_FAST_KEY, false));

	if (typeof window !== 'undefined') {
		$effect.root(() => {
			$effect(() => save(NOTATION_KEY, notation));
			$effect(() => save(THEME_KEY, theme));
			$effect(() => save(FAIL_FAST_KEY, failFast ? '1' : '0'));
		});
	}

	return {
		get notation() {
			return notation;
		},
		set notation(v: Notation) {
			notation = v;
		},
		toggleNotation() {
			notation = notation === 'ru' ? 'en' : 'ru';
		},
		get theme() {
			return theme;
		},
		set theme(v: Theme) {
			theme = v;
		},
		toggleTheme() {
			theme = theme === 'dark' ? 'light' : 'dark';
		},
		get failFast() {
			return failFast;
		},
		set failFast(v: boolean) {
			failFast = v;
		}
	};
}

export const settings = createSettings();

export function translateTex(tex: string, notation: Notation): string {
	if (notation === 'ru') return tex;
	let out = tex;
	for (const key of RU_KEYS) {
		out = out.split(key).join(RU_TO_EN[key]);
	}
	return out;
}
