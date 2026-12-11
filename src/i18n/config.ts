// Idiomas do site. A chave é o segmento usado na URL (o padrão fica sem prefixo).
export const LOCALES = {
  'pt-br': { label: 'Português', shortLabel: 'PT', htmlLang: 'pt-BR', ogLocale: 'pt_BR' },
  en: { label: 'English', shortLabel: 'EN', htmlLang: 'en', ogLocale: 'en_US' },
} as const;

export type Locale = keyof typeof LOCALES;

export const DEFAULT_LOCALE: Locale = 'pt-br';

export const LOCALE_KEYS = Object.keys(LOCALES) as Locale[];

export function isLocale(value: string | undefined): value is Locale {
  return value !== undefined && value in LOCALES;
}
