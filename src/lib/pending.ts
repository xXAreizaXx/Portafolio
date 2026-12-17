/** Marcador de contenido pendiente: `{{...}}` (ver README). */
const PLACEHOLDER = /\{\{[^}]*\}\}/;

export function isPending(value: string | undefined | null): boolean {
  return typeof value === 'string' && PLACEHOLDER.test(value);
}

/** Divide un texto en fragmentos normales y fragmentos pendientes para resaltarlos. */
export function splitPending(value: string): { text: string; pending: boolean }[] {
  return value
    .split(/(\{\{[^}]*\}\})/g)
    .filter((part) => part.length > 0)
    .map((part) => ({ text: part, pending: PLACEHOLDER.test(part) }));
}
