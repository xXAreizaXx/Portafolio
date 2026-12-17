import { $$ } from './env';
import { showToast } from './toast';

export async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.append(ta);
    ta.select();
    const ok = document.execCommand('copy');
    ta.remove();
    return ok;
  }
}

export function initCopy(): void {
  $$<HTMLButtonElement>('[data-copy]').forEach((btn) => {
    const label = btn.querySelector<HTMLElement>('[data-copy-label]');
    const original = label?.textContent ?? '';
    btn.addEventListener('click', async () => {
      if (await copyText(btn.dataset.copy ?? '')) {
        showToast(btn.dataset.toast ?? '');
        if (label) {
          label.textContent = btn.dataset.done ?? original;
          setTimeout(() => (label.textContent = original), 1600);
        }
      }
    });
  });
}
