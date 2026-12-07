import { derived } from 'svelte/store';
import { locale } from '#lib/i18n.ts';
import type { Language } from '#lib/translations.ts';
import en from './en.json';
import es from './es.json';
import zh from './zh.json';
import ru from './ru.json';
import be from './be.json';
import ka from './ka.json';

const articles = { en, es, zh, ru, be, ka } satisfies Record<Language, typeof en>;
export const story = derived(locale, (language) => articles[language]);
