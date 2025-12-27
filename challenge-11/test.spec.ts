import { describe, it, expect } from 'vitest';
import { findUnsafeGifts } from './solution.js';

describe('Challenge 11', () => {
  it('should return 0 when all gifts are next to a camera', () => {
    const warehouse = [
      '.*.',
      '*#*',
      '.*.'
    ];
    expect(findUnsafeGifts(warehouse)).toBe(0);
  });

  it('should return 1 when one gift has no cameras around', () => {
    const warehouse = [
      '...',
      '.*.',
      '...'
    ];
    expect(findUnsafeGifts(warehouse)).toBe(1);
  });

  it('should return 2 when gifts are not next to cameras in a 3x3 warehouse', () => {
    const warehouse = [
      '*.*',
      '...',
      '*#*'
    ];
    expect(findUnsafeGifts(warehouse)).toBe(2);
  });

  it('should return 4 when gifts are in diagonal to the camera', () => {
    const warehouse = [
      '.....',
      '.*.*.',
      '..#..',
      '.*.*.',
      '.....'
    ];
    expect(findUnsafeGifts(warehouse)).toBe(4);
  });

  it('should return 0 for an empty warehouse', () => {
    expect(findUnsafeGifts([])).toBe(0);
  });
});
