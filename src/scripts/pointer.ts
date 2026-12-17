import { $$, finePointer, reducedMotion } from './env';

/** Resplandor que sigue al cursor en el hero. */
export function initGlow(): void {
  if (!finePointer() || reducedMotion()) return;
  $$('[data-glow]').forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${e.clientX - r.left}px`);
      el.style.setProperty('--my', `${e.clientY - r.top}px`);
    });
  });
}

/** Inclinación 3D + foco de luz en tarjetas `[data-tilt]`. */
export function initTilt(): void {
  if (!finePointer()) return;
  const max = reducedMotion() ? 0 : 5;
  $$('[data-tilt]').forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse') return;
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      card.classList.add('is-tilting');
      card.style.setProperty('--sx', `${px * 100}%`);
      card.style.setProperty('--sy', `${py * 100}%`);
      card.style.setProperty('--ry', `${(px - 0.5) * 2 * max}deg`);
      card.style.setProperty('--rx', `${(0.5 - py) * 2 * max}deg`);
    });
    card.addEventListener('pointerleave', () => {
      card.classList.remove('is-tilting');
      card.style.setProperty('--rx', '0deg');
      card.style.setProperty('--ry', '0deg');
    });
  });
}
