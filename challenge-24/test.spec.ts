import { describe, it, expect } from 'vitest';
import { isTreesSynchronized } from './solution.js';

describe('Challenge 24', () => {
  it('should return true for synchronized trees', () => {
    const tree1 = {
      value: '🎄',
      left: { value: '⭐' },
      right: { value: '🎅' }
    };

    const tree2 = {
      value: '🎄',
      left: { value: '🎅' },
      right: { value: '⭐' }
    };

    expect(isTreesSynchronized(tree1, tree2)).toEqual([true, '🎄']);
  });

  it('should return false for asymmetrical trees', () => {
    const tree1 = {
      value: '🎄',
      left: { value: '⭐' },
      right: { value: '🎅' }
    };

    const tree3 = {
      value: '🎄',
      left: { value: '🎅' },
      right: { value: '🎁' }
    };

    expect(isTreesSynchronized(tree1, tree3)).toEqual([false, '🎄']);
  });

  it('should return false for trees with same children but wrong positions', () => {
    const tree1 = {
      value: '🎄',
      left: { value: '⭐' },
      right: { value: '🎅' }
    };

    const tree4 = {
      value: '🎄',
      left: { value: '⭐' },
      right: { value: '🎅' }
    };

    expect(isTreesSynchronized(tree1, tree4)).toEqual([false, '🎄']);
  });

  it('should return false for different root values', () => {
    expect(isTreesSynchronized(
      { value: '🎅' },
      { value: '🧑‍🎄' }
    )).toEqual([false, '🎅']);
  });
});
