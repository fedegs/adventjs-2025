export function findUnsafeGifts(warehouse: string[]): number {
  let unsafe = 0

  for (let rowIndex = 0; rowIndex < warehouse.length; rowIndex++) {
    const row = warehouse[rowIndex]
    for (let giftIndex = 0; giftIndex < row.length; giftIndex++) {
      if (row[giftIndex] !== '*') continue

      const left = warehouse[rowIndex]?.[giftIndex - 1]
      const right = warehouse[rowIndex]?.[giftIndex + 1]
      const up = warehouse[rowIndex - 1]?.[giftIndex]
      const down = warehouse[rowIndex + 1]?.[giftIndex]

      if (
        left === '#'
        || right === '#'
        || up === '#'
        || down === '#'
      ) continue

      unsafe++
    }
  }

  return unsafe
}
