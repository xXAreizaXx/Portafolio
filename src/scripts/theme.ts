import { $$, reducedMotion } from './env';

type VT = { ready: Promise<void>; finished: Promise<void> };
type DocWithVT = Document & { startViewTransition?: (cb: () => void) => VT };

export function initTheme(): { toggle: (origin?: { x: number; y: number }) => void } {
  const root = document.documentElement;

  const apply = (dark: boolean) => {
    root.classList.toggle('dark', dark);
    $$('[data-theme-toggle]').forEach((b) => b.setAttribute('aria-pressed', String(dark)));
    try {
      localStorage.setItem('theme', dark ? 'dark' : 'light');
    } catch {
      /* almacenamiento no disponible */
    }
  };

  const toggle = (origin?: { x: number; y: number }) => {
    const dark = !root.classList.contains('dark');
    const doc = document as DocWithVT;
    if (!doc.startViewTransition || reducedMotion()) return apply(dark);

    const x = origin?.x ?? innerWidth / 2;
    const y = origin?.y ?? 0;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    root.classList.add('theme-vt');
    const transition = doc.startViewTransition(() => apply(dark));
    void transition.ready.then(() =>
      root.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 550, easing: 'ease-in-out', pseudoElement: '::view-transition-new(root)' },
      ),
    );
    void transition.finished.finally(() => root.classList.remove('theme-vt'));
  };

  $$<HTMLButtonElement>('[data-theme-toggle]').forEach((btn) => {
    btn.setAttribute('aria-pressed', String(root.classList.contains('dark')));
    btn.addEventListener('click', () => {
      const r = btn.getBoundingClientRect();
      toggle({ x: r.left + r.width / 2, y: r.top + r.height / 2 });
    });
  });

  return { toggle };
}
