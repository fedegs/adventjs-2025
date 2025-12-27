import { describe, it, expect } from 'vitest';
import { elfBattle } from './solution.js';

describe('Challenge 12', () => {
  it('should result in a draw for A vs B', () => {
    expect(elfBattle('A', 'B')).toBe(0);
  });

  it('should result in Elf 1 winning for F vs B', () => {
    expect(elfBattle('F', 'B')).toBe(1);
  });

  it('should result in a draw for AAB vs BBA', () => {
    expect(elfBattle('AAB', 'BBA')).toBe(0);
  });

  it('should result in Elf 1 winning for AFA vs BBA', () => {
    expect(elfBattle('AFA', 'BBA')).toBe(1);
  });

  it('should result in Elf 1 winning for AFAB vs BBAF', () => {
    expect(elfBattle('AFAB', 'BBAF')).toBe(1);
  });

  it('should result in Elf 2 winning for AA vs FF', () => {
    expect(elfBattle('AA', 'FF')).toBe(2);
  });

  it('should return 0 for same health at the end without reaching 0', () => {
    expect(elfBattle('AB', 'BA')).toBe(0);
  });
});
