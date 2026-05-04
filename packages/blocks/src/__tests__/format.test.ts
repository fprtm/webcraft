import { describe, it, expect } from 'vitest';
import { formatIdr } from '../shared/format';

describe('formatIdr', () => {
  it('formats whole thousands', () => {
    expect(formatIdr(50000)).toContain('50.000');
  });

  it('formats millions', () => {
    expect(formatIdr(1500000)).toContain('1.500.000');
  });

  it('returns IDR currency symbol', () => {
    expect(formatIdr(10000)).toContain('Rp');
  });

  it('handles zero', () => {
    expect(formatIdr(0)).toContain('0');
  });
});
