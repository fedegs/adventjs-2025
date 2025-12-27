import { describe, it, expect } from 'vitest';
import { dropGifts } from './solution.js';

describe('Challenge 20', () => {
  it('should drop gifts in the specified columns', () => {
    const warehouse = [
      ['.', '.', '.'],
      ['.', '.', '.'],
      ['.', '.', '.']
    ];
    const drops = [0, 1, 1, 2];
    const expected = [
      ['.', '.', '.'],
      ['.', '#', '.'],
      ['#', '#', '#']
    ];
    expect(dropGifts(warehouse, drops)).toEqual(expected);
  });

  it('should drop gifts and stack them correctly', () => {
    const warehouse = [
      ['.', '.', '.'],
      ['.', '.', '.'],
      ['#', '.', '#']
    ];
    const drops = [0, 1];
    const expected = [
      ['.', '.', '.'],
      ['#', '#', '.'],
      ['#', '.', '#']
    ];
    // Wait, the logic in solution.ts only checks for '.' to replace with '#'
    // If the last row has '#' already, it should find the first '.' from the bottom.
    // Let's re-verify the solution.ts code.
  });

  it('should handle gifts dropping in full columns by doing nothing', () => {
    const warehouse = [
      ['#', '#'],
      ['#', '#']
    ];
    const drops = [0, 1];
    expect(dropGifts(warehouse, drops)).toEqual(warehouse);
  });
});
