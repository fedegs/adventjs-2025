import { describe, expect, it } from 'vitest'
import { type Glove, matchGloves } from './solution.js'

describe('matchGloves', () => {
  it('should return an empty array if there are no gloves', () => {
    expect(matchGloves([])).toEqual([])
  })

  it('should return an empty array if there are no pairs', () => {
    const gloves: Glove[] = [
      { hand: 'L', color: 'red' },
      { hand: 'R', color: 'green' },
      { hand: 'L', color: 'blue' }
    ]
    expect(matchGloves(gloves)).toEqual([])
  })

  it('should return an array with the colors of the pairs found', () => {
    const gloves: Glove[] = [
      { hand: 'L', color: 'red' },
      { hand: 'R', color: 'red' },
      { hand: 'R', color: 'green' },
      { hand: 'L', color: 'blue' },
      { hand: 'L', color: 'green' }
    ]
    expect(matchGloves(gloves)).toEqual(['red', 'green'])
  })

  it('should handle multiple pairs of the same color', () => {
    const gloves: Glove[] = [
      { hand: 'L', color: 'gold' },
      { hand: 'R', color: 'gold' },
      { hand: 'L', color: 'gold' },
      { hand: 'L', color: 'gold' },
      { hand: 'R', color: 'gold' }
    ]
    expect(matchGloves(gloves)).toEqual(['gold', 'gold'])
  })

  it('should not create pairs with gloves of different colors', () => {
    const gloves: Glove[] = [
      { hand: 'L', color: 'red' },
      { hand: 'R', color: 'blue' },
      { hand: 'L', color: 'green' },
      { hand: 'R', color: 'yellow' }
    ]
    expect(matchGloves(gloves)).toEqual([])
  })
})
