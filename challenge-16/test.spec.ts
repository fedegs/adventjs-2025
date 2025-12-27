import { describe, it, expect } from 'vitest';
import { packGifts } from './solution.js';

describe('Challenge 16', () => {
  it('should return 2 sleighs for [2, 3, 4, 1] with max weight 5', () => {
    expect(packGifts([2, 3, 4, 1], 5)).toBe(2);
  });

  it('should return 3 sleighs for [3, 3, 2, 1] with max weight 3', () => {
    expect(packGifts([3, 3, 2, 1], 3)).toBe(3);
  });

  it('should return 2 sleighs for [1, 1, 1, 1] with max weight 2', () => {
    expect(packGifts([1, 1, 1, 1], 2)).toBe(2);
  });

  it('should return null if a gift exceeds max weight', () => {
    expect(packGifts([5, 6, 1], 5)).toBe(null);
  });

  it('should return 0 for an empty list of gifts', () => {
    expect(packGifts([], 10)).toBe(0);
  });
});
