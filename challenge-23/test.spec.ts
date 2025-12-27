import { describe, it, expect } from 'vitest';
import { minStepsToDeliver } from './solution.js';

describe('Challenge 23', () => {
  it('should return 4 for the example map', () => {
    const map = [
      ['S', '.', 'G'],
      ['.', '#', '.'],
      ['G', '.', '.']
    ];
    expect(minStepsToDeliver(map)).toBe(4);
  });

  it('should return -1 if a gift is unreachable', () => {
    const map = [
      ['S', '#', 'G'],
      ['#', '#', '.'],
      ['G', '.', '.']
    ];
    expect(minStepsToDeliver(map)).toBe(-1);
  });

  it('should return 1 for a direct S-G path', () => {
    expect(minStepsToDeliver([['S', 'G']])).toBe(1);
  });

  it('should return 0 if there are no gifts', () => {
    expect(minStepsToDeliver([['S', '.']])).toBe(0);
  });
});
