import { describe, it, expect } from 'vitest';
import { hasFourLights } from './solution.js';

describe('Challenge 17', () => {
  it('should return true for 4 red lights in horizontal', () => {
    const board = [
      ['.', '.', '.', '.', '.'],
      ['R', 'R', 'R', 'R', '.'],
      ['G', 'G', '.', '.', '.']
    ];
    expect(hasFourLights(board)).toBe(true);
  });

  it('should return true for 4 green lights in vertical', () => {
    const board = [
      ['.', 'G', '.', '.'],
      ['.', 'G', '.', '.'],
      ['.', 'G', '.', '.'],
      ['.', 'G', '.', '.']
    ];
    expect(hasFourLights(board)).toBe(true);
  });

  it('should return false when no 4 lights are in a row', () => {
    const board = [
      ['R', 'G', 'R'],
      ['G', 'R', 'G'],
      ['G', 'R', 'G']
    ];
    expect(hasFourLights(board)).toBe(false);
  });

  it('should return false for an empty board', () => {
    expect(hasFourLights([])).toBe(false);
  });
});
