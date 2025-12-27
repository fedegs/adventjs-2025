import { describe, it, expect } from 'vitest';
import { findUniqueToy } from './solution.js';

describe('Challenge 08', () => {
  it('should return the first non-repeated letter', () => {
    expect(findUniqueToy('Gift')).toBe('G');
    expect(findUniqueToy('reindeeR')).toBe('i');
    expect(findUniqueToy('abcDEF')).toBe('a');
    expect(findUniqueToy('sTreSS')).toBe('T');
    expect(findUniqueToy('z')).toBe('z');
    expect(findUniqueToy('aAaAaAF')).toBe('F');
  });

  it('should return an empty string if all letters repeat', () => {
    expect(findUniqueToy('sS')).toBe('');
    expect(findUniqueToy('AaBbCc')).toBe('');
  });

  it('should return an empty string for an empty input', () => {
    expect(findUniqueToy('')).toBe('');
  });
});
