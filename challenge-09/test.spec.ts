import { describe, it, expect } from 'vitest';
import { moveReno } from './solution.js';

describe('Challenge 09', () => {
  const board = `
.....
.*#.*
.@...
.....
`;

  it('should return "fail" when moving but not picking up anything', () => {
    expect(moveReno(board, 'D')).toBe('fail');
    expect(moveReno(board, 'RR')).toBe('fail');
  });

  it('should return "success" when picking up something (*)', () => {
    expect(moveReno(board, 'U')).toBe('success');
    expect(moveReno(board, 'RRRUU')).toBe('success');
    expect(moveReno(board, 'UUU')).toBe('success');
  });

  it('should return "crash" when hitting an obstacle (#) or going out of bounds', () => {
    expect(moveReno(board, 'RU')).toBe('crash');
    expect(moveReno(board, 'DD')).toBe('crash');
  });
});
