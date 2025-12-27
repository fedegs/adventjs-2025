import { describe, it, expect } from 'vitest';
import { drawTree } from './solution.js';

describe('Challenge 07', () => {
  it('should draw a tree of height 5 with ornament "o" and frequency 2', () => {
    const expected =
      `    *
   o*o
  *o*o*
 o*o*o*o
*o*o*o*o*
    #`;
    expect(drawTree(5, 'o', 2)).toBe(expected);
  });

  it('should draw a tree of height 3 with ornament "@" and frequency 3', () => {
    const expected =
      `  *
 *@*
*@**@
  #`;
    expect(drawTree(3, '@', 3)).toBe(expected);
  });

  it('should draw a tree of height 4 with ornament "+" and frequency 1', () => {
    const expected =
      `   +
  +++
 +++++
+++++++
   #`;
    expect(drawTree(4, '+', 1)).toBe(expected);
  });
});
