import { initCopy } from './copy';
import { initCounters } from './counters';
import { initEasterEgg } from './egg';
import { initMenu } from './menu';
import { initPalette } from './palette';
import { initGlow, initTilt } from './pointer';
import { initReveal } from './reveal';
import { initProgress, initScrollSpy } from './scroll';
import { initTheme } from './theme';

const theme = initTheme();
initReveal();
initCounters();
initGlow();
initTilt();
initProgress();
initScrollSpy();
initMenu();
initCopy();
initEasterEgg();
initPalette({ toggleTheme: () => theme.toggle() });

// Al cambiar de idioma, conserva la sección actual.
document.querySelectorAll<HTMLAnchorElement>('[data-lang-switch]').forEach((link) => {
  link.addEventListener('click', () => {
    link.hash = location.hash;
  });
});
