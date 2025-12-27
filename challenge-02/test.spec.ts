import { describe, it, expect } from 'vitest';
import { manufactureGifts } from './solution.js';

describe('Challenge 02', () => {
  it('should manufacture gifts according to quantity and filter invalid quantities', () => {
    const production1 = [
      { toy: 'car', quantity: 3 },
      { toy: 'doll', quantity: 1 },
      { toy: 'ball', quantity: 2 }
    ];
    expect(manufactureGifts(production1)).toEqual(['car', 'car', 'car', 'doll', 'ball', 'ball']);
  });

  it('should ignore toys with quantities less than or equal to 0', () => {
    const production2 = [
      { toy: 'train', quantity: 0 },
      { toy: 'bear', quantity: -2 },
      { toy: 'puzzle', quantity: 1 }
    ];
    expect(manufactureGifts(production2)).toEqual(['puzzle']);
  });

  it('should return an empty array for an empty production list', () => {
    const production3: { toy: string; quantity: number; }[] = [];
    expect(manufactureGifts(production3)).toEqual([]);
  });

  it('should handle non-numeric quantities by ignoring them', () => {
    const production4 = [
      { toy: 'robot', quantity: 2 },
      { toy: 'bike', quantity: 'not a number' as any }, // Simulate invalid quantity type
      { toy: 'scooter', quantity: 1 }
    ];
    expect(manufactureGifts(production4)).toEqual(['robot', 'robot', 'scooter']);
  });
});
