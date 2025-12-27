import { describe, it, expect } from 'vitest';
import { runFactory } from './solution.js';

describe('Challenge 13', () => {
  it('should return "completed" for a simple path to exit', () => {
    expect(runFactory(['>>.'])).toBe('completed');
  });

  it('should return "broken" if it goes out of bounds', () => {
    expect(runFactory(['>>>'])).toBe('broken');
    expect(runFactory(['>>v', '<<<'])).toBe('broken');
  });

  it('should return "loop" if it visits a position twice', () => {
    expect(runFactory(['>><'])).toBe('loop');
    expect(runFactory(['v.', '^.'])).toBe('loop');
  });

  it('should return "completed" for multi-line paths', () => {
    expect(runFactory(['>>v', '..<'])).toBe('completed');
    expect(runFactory(['>v.', '^..'])).toBe('completed');
  });
});
