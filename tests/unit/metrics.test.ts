import { describe, expect, it } from 'vitest';
import { formatMetric, groupDigits } from '../../src/lib/metrics';

describe('metrics', () => {
  it('agrupa miles según el idioma', () => {
    expect(groupDigits(10000, 'es')).toBe('10.000');
    expect(groupDigits(10000, 'en')).toBe('10,000');
    expect(groupDigits(98, 'es')).toBe('98');
    expect(groupDigits(1234567, 'en')).toBe('1,234,567');
  });
  it('aplica prefijo y sufijo', () => {
    expect(formatMetric({ value: 5000, suffix: '+' }, 'es')).toBe('5.000+');
    expect(formatMetric({ value: 20, prefix: '−', suffix: '%' }, 'en')).toBe('−20%');
  });
  it('permite formatear un valor intermedio (contador)', () => {
    expect(formatMetric({ value: 10000 }, 'en', 4999.6)).toBe('5,000');
  });
});
