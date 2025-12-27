import { expect, test } from 'vitest'
import { timeUntilTakeOff } from './solution.js'

const takeoff = '2025*12*25@00|00|00 NP'

test('should return 30 seconds when 30 seconds before takeoff', () => {
  expect(timeUntilTakeOff('2025*12*24@23|59|30 NP', takeoff)).toBe(30)
})

test('should return 0 seconds when at the exact takeoff moment', () => {
  expect(timeUntilTakeOff('2025*12*25@00|00|00 NP', takeoff)).toBe(0)
})

test('should return -12 seconds when 12 seconds after takeoff', () => {
  expect(timeUntilTakeOff('2025*12*25@00|00|12 NP', takeoff)).toBe(-12)
})
