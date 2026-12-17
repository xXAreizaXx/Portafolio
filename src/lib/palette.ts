export interface PaletteCommand {
  id: string;
  label: string;
  group: string;
  /** Texto extra que también se busca (atajos, sinónimos). */
  keywords?: string;
  href?: string;
  action?: string;
}

export function normalize(text: string): string {
  return text
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()
    .trim();
}

/** Filtra y ordena comandos: prefijo > subcadena > letras en orden (búsqueda "difusa"). */
export function filterCommands(commands: PaletteCommand[], query: string): PaletteCommand[] {
  const q = normalize(query);
  if (!q) return commands;
  const scored: { cmd: PaletteCommand; score: number }[] = [];
  for (const cmd of commands) {
    const hay = normalize(`${cmd.label} ${cmd.keywords ?? ''}`);
    const label = normalize(cmd.label);
    let score = -1;
    if (label.startsWith(q)) score = 3;
    else if (hay.includes(q)) score = 2;
    else if (isSubsequence(q, hay)) score = 1;
    if (score > 0) scored.push({ cmd, score });
  }
  return scored.sort((a, b) => b.score - a.score).map((s) => s.cmd);
}

function isSubsequence(needle: string, haystack: string): boolean {
  let i = 0;
  for (const ch of haystack) if (ch === needle[i]) i++;
  return i === needle.length;
}
