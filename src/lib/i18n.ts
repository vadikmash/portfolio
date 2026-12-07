import { derived, get, readonly, writable } from 'svelte/store';
import { languages, translations, type Language } from './translations.ts';

export { languages };
type Preference = Language | 'auto';
const storageKey = 'portfolio.language';
const selected = writable<Preference>('auto');
const active = writable<Language>('en');

export const locale = readonly(active);
export const preference = readonly(selected);
export const messages = derived(active, (language) => translations[language]);

function isLanguage(value: string | null): value is Language {
	return languages.some(({ code }) => code === value);
}

function browserLanguage(): Language {
	const preferred = navigator.languages?.length ? navigator.languages : [navigator.language];
	for (const tag of preferred) {
		const code = tag.toLowerCase().split('-')[0];
		if (isLanguage(code)) return code;
	}
	return 'en';
}

function apply(value: Preference) {
	const language = value === 'auto' ? browserLanguage() : value;
	document.documentElement.lang = language;
	selected.set(value);
	active.set(language);
}

function savedPreference(): Preference {
	try {
		const value = localStorage.getItem(storageKey);
		if (isLanguage(value)) return value;
	} catch {
		// Storage may be disabled in the visitor’s browser.
	}
	return 'auto';
}

export function setPreference(value: string) {
	if (value !== 'auto' && !isLanguage(value)) return;
	apply(value);
	try {
		if (value === 'auto') localStorage.removeItem(storageKey);
		else localStorage.setItem(storageKey, value);
	} catch {
		// The selection still applies for this visit.
	}
}

export function initializeLocale() {
	apply(savedPreference());
	function onLanguageChange() {
		if (get(selected) === 'auto') apply('auto');
	}
	function onStorage(event: StorageEvent) {
		if (event.key === storageKey || event.key === null) apply(savedPreference());
	}
	window.addEventListener('languagechange', onLanguageChange);
	window.addEventListener('storage', onStorage);
	return () => {
		window.removeEventListener('languagechange', onLanguageChange);
		window.removeEventListener('storage', onStorage);
	};
}
