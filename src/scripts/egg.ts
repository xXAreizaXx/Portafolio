import { showToast } from './toast';

const KONAMI = [
  'ArrowUp',
  'ArrowUp',
  'ArrowDown',
  'ArrowDown',
  'ArrowLeft',
  'ArrowRight',
  'ArrowLeft',
  'ArrowRight',
  'b',
  'a',
];

export function toggleHacker(): void {
  const root = document.documentElement;
  const on = root.classList.toggle('hacker');
  const el = document.getElementById('toast');
  showToast(on ? (el?.dataset.hackerOn ?? '') : (el?.dataset.hackerOff ?? ''));
}

/** ↑↑↓↓←→←→BA activa el "modo hacker". */
export function initEasterEgg(): void {
  let i = 0;
  addEventListener('keydown', (e) => {
    const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    i = key === KONAMI[i] ? i + 1 : key === KONAMI[0] ? 1 : 0;
    if (i === KONAMI.length) {
      i = 0;
      toggleHacker();
    }
  });
}
