import { describe, it, expect } from 'vitest';
import { findGiftPath } from './solution.js';

describe('Challenge 14', () => {
  const workshop = {
    storage: {
      shelf: {
        box1: 'train',
        box2: 'switch'
      },
      box: 'car'
    },
    gift: 'doll'
  };

  it('should find the path to "train"', () => {
    expect(findGiftPath(workshop, 'train')).toEqual(['storage', 'shelf', 'box1']);
  });

  it('should find the path to "switch"', () => {
    expect(findGiftPath(workshop, 'switch')).toEqual(['storage', 'shelf', 'box2']);
  });

  it('should find the path to "car"', () => {
    expect(findGiftPath(workshop, 'car')).toEqual(['storage', 'box']);
  });

  it('should find the path to "doll"', () => {
    expect(findGiftPath(workshop, 'doll')).toEqual(['gift']);
  });

  it('should return an empty array if gift is not found', () => {
    expect(findGiftPath(workshop, 'plane')).toEqual([]);
  });

  it('should handle simple flat objects', () => {
    expect(findGiftPath({ a: 1, b: 2 }, 1)).toEqual(['a']);
  });
});
