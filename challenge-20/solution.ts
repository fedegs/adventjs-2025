export function dropGifts(warehouse: string[][], drops: number[]): string[][] {
  const result = warehouse.map(row => [...row])

  for (const drop of drops) {
    for (let i = result.length - 1; i >= 0; i--) {
      if (result[i][drop] === '.') {
        result[i][drop] = '#'
        break
      }
    }
  }

  return result
}