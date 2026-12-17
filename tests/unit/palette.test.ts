import { describe, expect, it } from 'vitest';
import { filterCommands, normalize, type PaletteCommand } from '../../src/lib/palette';

const cmds: PaletteCommand[] = [
  { id: 'a', label: 'Proyectos', group: 'Ir a', href: '#projects' },
  {
    id: 'b',
    label: 'Cambiar tema claro/oscuro',
    group: 'Acciones',
    action: 'theme',
    keywords: 'dark light',
  },
  { id: 'c', label: 'Experiencia', group: 'Ir a', href: '#experience' },
  { id: 'd', label: 'Formación', group: 'Ir a', href: '#credentials' },
];

describe('palette', () => {
  it('normaliza acentos y mayúsculas', () => {
    expect(normalize('  FormaCIÓN ')).toBe('formacion');
  });
  it('sin consulta devuelve todo', () => {
    expect(filterCommands(cmds, '')).toHaveLength(4);
  });
  it('prioriza prefijo, luego subcadena y luego letras en orden', () => {
    expect(filterCommands(cmds, 'pro').map((c) => c.id)[0]).toBe('a');
    expect(filterCommands(cmds, 'formacion').map((c) => c.id)).toEqual(['d']);
    expect(filterCommands(cmds, 'dark').map((c) => c.id)).toEqual(['b']);
    expect(filterCommands(cmds, 'exp').map((c) => c.id)).toEqual(['c']);
    expect(filterCommands(cmds, 'prys').map((c) => c.id)).toEqual(['a']);
  });
  it('sin coincidencias devuelve vacío', () => {
    expect(filterCommands(cmds, 'zzz')).toEqual([]);
  });
});
