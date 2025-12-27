import { describe, it, expect } from 'vitest';
import { maxDepth } from './solution.js';

describe('Challenge 10', () => {
  it('should return the maximum depth for balanced brackets', () => {
    expect(maxDepth('[]')).toBe(1);
    expect(maxDepth('[[]]')).toBe(2);
    expect(maxDepth('[][]')).toBe(1);
    expect(maxDepth('[[][]]')).toBe(2);
    expect(maxDepth('[[[]]]')).toBe(3);
    expect(maxDepth('[][[]][]')).toBe(2);
  });

  it('should return -1 for unbalanced brackets', () => {
    expect(maxDepth('][')).toBe(-1);
    expect(maxDepth('[[[')).toBe(-1);
    expect(maxDepth('[]]]')).toBe(-1);
    expect(maxDepth('[][][')).toBe(-1);
  });

  it('should return 0 for an empty string', () => {
    expect(maxDepth('')).toBe(0);
  });
});
