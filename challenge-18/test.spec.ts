import { describe, it, expect } from 'vitest';
import { hasFourInARow } from './solution.js';

describe('Challenge 18', () => {
  it('should return true for 4 red lights in diagonal ↘', () => {
    const board = [
      ['R', '.', '.', '.'],
      ['.', 'R', '.', '.'],
      ['.', '.', 'R', '.'],
      ['.', '.', '.', 'R']
    ];
    expect(hasFourInARow(board)).toBe(true);
  });

  it('should return true for 4 green lights in diagonal ↙', () => {
    const board = [
      ['.', '.', '.', 'G'],
      ['.', '.', 'G', '.'],
      ['.', 'G', '.', '.'],
      ['G', '.', '.', '.']
    ];
    expect(hasFourInARow(board)).toBe(true);
  });

  it('should return true for 4 red lights in horizontal', () => {
    const board = [
      ['R', 'R', 'R', 'R'],
      ['G', 'G', '.', '.'],
      ['.', '.', '.', '.'],
      ['.', '.', '.', '.']
    ];
    expect(hasFourInARow(board)).toBe(true);
  });

  it('should return false when no 4 lights are in a row', () => {
    const board = [
      ['R', 'G', 'R'],
      ['G', 'R', 'G'],
      ['G', 'R', 'G']
    ];
    expect(hasFourInARow(board)).toBe(false);
  });

  it('should return false for an empty board', () => {
    expect(hasFourInARow([])).toBe(false);
  });
});
