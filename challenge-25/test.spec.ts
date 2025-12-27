import { describe, it, expect } from 'vitest';
import { execute } from './solution.js';

describe('Challenge 25', () => {
  it('should handle simple arithmetic', () => {
    expect(execute('+++')).toBe(3);
    expect(execute('+--')).toBe(-1);
  });

  it('should handle moves and loops', () => {
    expect(execute('>+++[-]')).toBe(0);
  });

  it('should handle moves and conditionals', () => {
    expect(execute('>>>+{++}')).toBe(3);
  });

  it('should handle complex mixed instructions', () => {
    expect(execute('+{[-]+}+')).toBe(2);
    expect(execute('{+}{+}{+}')).toBe(0);
    expect(execute('------[+]++')).toBe(2);
    expect(execute('-[++{-}]+{++++}')).toBe(5);
  });
});
