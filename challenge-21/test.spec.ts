import { describe, it, expect } from 'vitest';
import { clearGifts } from './solution.js';

describe('Challenge 21', () => {
  it('should clear rows when they are full of gifts', () => {
    const warehouse = [
      ['.', '.', '.'],
      ['.', '#', '.'],
      ['#', '#', '.']
    ];
    const drops = [2];
    // After dropping gift at col 2:
    // [
    //   ['.', '.', '.'],
    //   ['.', '#', '.'],
    //   ['#', '#', '#'] <- All #, row cleared
    // ]
    // After clearing:
    // [
    //   ['.', '.', '.'],
    //   ['.', '.', '.'],
    //   ['.', '#', '.']
    // ]
    const expected = [
      ['.', '.', '.'],
      ['.', '.', '.'],
      ['.', '#', '.']
    ];
    expect(clearGifts(warehouse, drops)).toEqual(expected);
  });

  it('should clear multiple rows if they become full', () => {
    const warehouse = [
      ['.', '.', '.'],
      ['#', '.', '#'],
      ['#', '#', '.']
    ];
    const drops = [1];
    // Drop at 1:
    // [
    //   ['.', '.', '.'],
    //   ['#', '.', '#'],
    //   ['#', '#', '#'] <- Clear
    // ]
    // Clear once:
    // [
    //   ['.', '.', '.'],
    //   ['.', '.', '.'],
    //   ['#', '.', '#']
    // ]
    // Wait, let's re-read the readme for exact behavior.
  });
});
