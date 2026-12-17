export interface Metric {
  value: number;
  prefix?: string | undefined;
  suffix?: string | undefined;
}

type Locale = 'es' | 'en';

/** Separador de miles por idioma (es: 10.000 · en: 10,000), igual que en el CV. */
export function groupDigits(value: number, locale: Locale): string {
  const sep = locale === 'es' ? '.' : ',';
  return Math.round(value)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, sep);
}

export function formatMetric(
  metric: Metric,
  locale: Locale,
  current: number = metric.value,
): string {
  return `${metric.prefix ?? ''}${groupDigits(current, locale)}${metric.suffix ?? ''}`;
}
