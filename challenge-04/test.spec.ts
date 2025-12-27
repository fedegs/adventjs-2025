import { describe, it, expect } from 'vitest';
import { decodeSantaPin } from './solution.js';

describe('Challenge 04', () => {
  it('should decode the PIN correctly with operations and repeat block', () => {
    expect(decodeSantaPin('[1++][2-][3+][<]')).toBe('3144');
  });

  it('should handle modulo arithmetic correctly', () => {
    expect(decodeSantaPin('[9+][0-][4][<]')).toBe('0944');
  });

  it('should return null if the PIN has less than 4 digits', () => {
    expect(decodeSantaPin('[1+][2-]')).toBeNull();
  });

  it('should handle blocks without operations', () => {
    expect(decodeSantaPin('[1][2][3][4]')).toBe('1234');
  });

  it('should handle a complex case with multiple operations and repeats', () => {
    expect(decodeSantaPin('[8-][<][<][<]')).toBe('7777');
  });

  it('should return null for an empty string', () => {
    expect(decodeSantaPin('')).toBeNull();
  });

  it('should return null if the first block is a repeat', () => {
    expect(decodeSantaPin('[<][1][2][3]')).toBeNull();
  });
});
