import { filterCommands, type PaletteCommand } from '../lib/palette';
import { copyText } from './copy';
import { toggleHacker } from './egg';
import { showToast } from './toast';

interface PaletteData {
  commands: PaletteCommand[];
  email?: string;
  toastCopied: string;
}

export function initPalette(actions: { toggleTheme: () => void }): void {
  const dialog = document.querySelector<HTMLDialogElement>('dialog.palette');
  const dataEl = document.getElementById('palette-data');
  if (!dialog || !dataEl?.textContent) return;
  const data = JSON.parse(dataEl.textContent) as PaletteData;
  const input = dialog.querySelector<HTMLInputElement>('input')!;
  const list = dialog.querySelector<HTMLUListElement>('[role="listbox"]')!;
  const empty = dialog.querySelector<HTMLElement>('[data-empty]')!;
  let results: PaletteCommand[] = [];
  let active = 0;

  const render = () => {
    results = filterCommands(data.commands, input.value);
    active = Math.min(active, Math.max(0, results.length - 1));
    list.replaceChildren();
    let lastGroup = '';
    results.forEach((cmd, i) => {
      if (cmd.group !== lastGroup && !input.value) {
        lastGroup = cmd.group;
        const h = document.createElement('li');
        h.setAttribute('role', 'presentation');
        h.className = 'mono px-4 pt-3 pb-1 text-xs uppercase tracking-wide text-muted';
        h.textContent = cmd.group;
        list.append(h);
      }
      const li = document.createElement('li');
      li.id = `cmd-${i}`;
      li.setAttribute('role', 'option');
      li.setAttribute('aria-selected', String(i === active));
      li.className =
        'palette-option flex cursor-pointer items-center justify-between gap-3 px-4 py-3 text-sm';
      li.textContent = cmd.label;
      li.addEventListener('pointermove', () => setActive(i, false));
      li.addEventListener('click', () => run(cmd));
      list.append(li);
    });
    empty.hidden = results.length > 0;
    input.setAttribute('aria-activedescendant', results.length ? `cmd-${active}` : '');
  };

  const setActive = (i: number, scroll = true) => {
    active = (i + results.length) % Math.max(1, results.length);
    list
      .querySelectorAll('[role="option"]')
      .forEach((el, idx) => el.setAttribute('aria-selected', String(idx === active)));
    input.setAttribute('aria-activedescendant', `cmd-${active}`);
    if (scroll) document.getElementById(`cmd-${active}`)?.scrollIntoView({ block: 'nearest' });
  };

  const close = () => dialog.close();
  const open = () => {
    input.value = '';
    active = 0;
    render();
    if (!dialog.open) dialog.showModal();
    input.focus();
  };

  const run = (cmd: PaletteCommand) => {
    close();
    switch (cmd.action) {
      case 'theme':
        return actions.toggleTheme();
      case 'hacker':
        return toggleHacker();
      case 'copy-email':
        if (data.email) void copyText(data.email).then((ok) => ok && showToast(data.toastCopied));
        return;
    }
    if (!cmd.href) return;
    if (cmd.href.startsWith('#')) {
      document.getElementById(cmd.href.slice(1))?.scrollIntoView({ behavior: 'smooth' });
      history.replaceState(null, '', cmd.href);
    } else if (cmd.action === 'external') window.open(cmd.href, '_blank', 'noopener,noreferrer');
    else if (cmd.action === 'download') {
      const a = document.createElement('a');
      a.href = cmd.href;
      a.download = '';
      a.click();
    } else location.href = cmd.href;
  };

  input.addEventListener('input', () => {
    active = 0;
    render();
  });
  input.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActive(active + 1);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActive(active - 1);
    } else if (e.key === 'Enter') {
      const cmd = results[active];
      if (cmd) {
        e.preventDefault();
        run(cmd);
      }
    }
  });
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) close();
  });
  document
    .querySelectorAll('[data-palette-open]')
    .forEach((b) => b.addEventListener('click', open));
  addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (dialog.open) close();
      else open();
    }
  });
}
