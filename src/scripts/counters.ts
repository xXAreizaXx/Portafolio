import { formatMetric } from '../lib/metrics';
import { $$, reducedMotion } from './env';

/** Cuenta desde 0 hasta el valor final cuando el número entra en pantalla. */
export function initCounters(): void {
  const els = $$<HTMLElement>('[data-counter]');
  if (reducedMotion() || !('IntersectionObserver' in window)) return;

  const run = (el: HTMLElement) => {
    const value = Number(el.dataset.value);
    const metric = { value, prefix: el.dataset.prefix, suffix: el.dataset.suffix };
    const locale = el.dataset.locale === 'en' ? 'en' : 'es';
    const duration = 1400;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      el.textContent = formatMetric(metric, locale, value * eased);
      if (t < 1) requestAnimationFrame(tick);
      else el.textContent = formatMetric(metric, locale);
    };
    requestAnimationFrame(tick);
  };

  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          run(entry.target as HTMLElement);
          io.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.6 },
  );
  els.forEach((el) => io.observe(el));
}
