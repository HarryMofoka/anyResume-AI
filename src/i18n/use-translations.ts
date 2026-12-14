/**
 * Lightweight local-first translation helper replacing removed next-intl hooks.
 * Formats keys into readable English labels and interpolates {param} placeholders.
 */
export function useTranslations(_namespace?: string) {
  return (key: string, params?: Record<string, unknown>): string => {
    let text = key
      .split('.')
      .pop()!
      .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
      .replace(/[_-]+/g, ' ');
    text = text.charAt(0).toUpperCase() + text.slice(1);
    if (params) {
      for (const [k, v] of Object.entries(params)) {
        text = text.replace(new RegExp(`\\{${k}\\}`, 'g'), String(v ?? ''));
      }
    }
    return text;
  };
}

export const t = useTranslations();
