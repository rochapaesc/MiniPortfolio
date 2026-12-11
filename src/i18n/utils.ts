import { DEFAULT_LOCALE, isLocale, type Locale } from '@/i18n/config';
import { type UiKey, ui } from '@/i18n/ui';

/** Converte o `Astro.currentLocale` em um idioma conhecido (ou o padrão). */
export function resolveLocale(currentLocale: string | undefined): Locale {
  return isLocale(currentLocale) ? currentLocale : DEFAULT_LOCALE;
}

/**
 * Retorna a função de tradução de um idioma.
 * Parâmetros no texto usam chaves: t('repos.homepageOf', { name: 'repo' }).
 */
export function useTranslations(locale: Locale) {
  return function t(key: UiKey, params: Record<string, string | number> = {}): string {
    const text = ui[locale][key] ?? ui[DEFAULT_LOCALE][key];
    return text.replace(/\{(\w+)\}/g, (match, name: string) => String(params[name] ?? match));
  };
}

/** Escolhe a forma singular ou plural de uma chave (`.one` / `.other`). */
export function pluralKey(base: 'repos.star' | 'repos.fork', count: number): UiKey {
  return count === 1 ? `${base}.one` : `${base}.other`;
}
