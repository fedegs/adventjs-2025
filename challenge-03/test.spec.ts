import { describe, it, expect } from 'vitest';
import { drawGift } from './solution.js';

describe('Challenge 03', () => {
  it('should draw a 4x4 gift with "*" symbol', () => {
    const expected = [
      "****",
      "*  *",
      "*  *",
      "****"
    ].join('\n');
    expect(drawGift(4, '*')).toBe(expected);
  });

  it('should draw a 3x3 gift with "#" symbol', () => {
    const expected = [
      "###",
      "# #",
      "###"
    ].join('\n');
    expect(drawGift(3, '#')).toBe(expected);
  });

  it('should draw a 2x2 gift with "-" symbol', () => {
    const expected = [
      "--",
      "--"
    ].join('\n');
    expect(drawGift(2, '-')).toBe(expected);
  });

  it('should return an empty string if size is 1', () => {
    expect(drawGift(1, '+')).toBe("");
  });

  it('should return an empty string if size is less than 2', () => {
    expect(drawGift(0, 'x')).toBe("");
    expect(drawGift(-5, 'o')).toBe("");
  });
});
