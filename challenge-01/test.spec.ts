import { describe, it, expect } from 'vitest';
import { filterGifts } from './solution.js';

describe('Challenge 01', () => {
  it('should filter out gifts with #', () => {
    const gifts1 = ['car', 'doll#arm', 'ball', '#train'];
    expect(filterGifts(gifts1)).toEqual(['car', 'ball']);
  });

  it('should return an empty array if all gifts are defective', () => {
    const gifts2 = ['#broken', '#rusty'];
    expect(filterGifts(gifts2)).toEqual([]);
  });

  it('should return an empty array for an empty list of gifts', () => {
    const gifts3: string[] = [];
    expect(filterGifts(gifts3)).toEqual([]);
  });
});