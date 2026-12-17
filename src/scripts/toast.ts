let timer: number | undefined;

export function showToast(message: string): void {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = message;
  el.classList.add('is-on');
  window.clearTimeout(timer);
  timer = window.setTimeout(() => el.classList.remove('is-on'), 1800);
}
