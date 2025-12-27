import { describe, it, expect } from 'vitest';
import { revealSantaRoute } from './solution.js';

describe('Challenge 19', () => {
  it('should reveal the correct route for MEX-CAN-UK-GER', () => {
    const routes = [
      ['MEX', 'CAN'],
      ['UK', 'GER'],
      ['CAN', 'UK']
    ];
    expect(revealSantaRoute(routes)).toEqual(['MEX', 'CAN', 'UK', 'GER']);
  });

  it('should reveal the correct route for a single segment', () => {
    const routes = [['A', 'B']];
    expect(revealSantaRoute(routes)).toEqual(['A', 'B']);
  });

  it('should reveal the correct route for another complex path', () => {
    const routes = [
      ['SPA', 'FRA'],
      ['ITA', 'GER'],
      ['FRA', 'ITA']
    ];
    expect(revealSantaRoute(routes)).toEqual(['SPA', 'FRA', 'ITA', 'GER']);
  });
});
