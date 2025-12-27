import { describe, it, expect } from 'vitest';
import { canEscape } from './solution.js';

describe('Challenge 22', () => {
  it('should return true for a maze with a clear path', () => {
    const maze = [
      ['S', '.', '#', '.'],
      ['#', '.', '#', '.'],
      ['.', '.', '.', '.'],
      ['#', '#', '#', 'E']
    ];
    expect(canEscape(maze)).toBe(true);
  });

  it('should return false if the exit is blocked', () => {
    const maze = [
      ['S', '#', '#'],
      ['.', '#', '.'],
      ['.', '#', 'E']
    ];
    expect(canEscape(maze)).toBe(false);
  });

  it('should return true for a single segment S to E', () => {
    expect(canEscape([['S', 'E']])).toBe(true);
  });

  it('should return true for a long winding path', () => {
    const maze = [
      ['S', '.', '.', '.', '.'],
      ['#', '#', '#', '#', '.'],
      ['.', '.', '.', '.', '.'],
      ['.', '#', '#', '#', '#'],
      ['.', '.', '.', '.', 'E']
    ];
    expect(canEscape(maze)).toBe(true);
  });

  it('should return false if path is blocked by 3x1 wall', () => {
    const maze = [
      ['S', '.', '.'],
      ['.', '.', '.'],
      ['#', '#', '#'],
      ['.', '.', 'E']
    ];
    expect(canEscape(maze)).toBe(false);
  });
});
