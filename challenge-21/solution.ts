export function clearGifts(
  warehouse: string[][],
  drops: number[]
): string[][] {
  const result = warehouse.map(row => [...row])
  const rows = result.length
  const cols = result[0].length

  for (const drop of drops) {
    for (let i = rows - 1; i >= 0; i--) {
      if (result[i][drop] === '.') {
        result[i][drop] = '#'

        let cleaned = true
        while (cleaned) {
          cleaned = false

          for (let r = rows - 1; r >= 0; r--) {
            if (result[r].every(cell => cell === '#')) {
              result.splice(r, 1)
              result.unshift(new Array(cols).fill('.'))
              cleaned = true
              break
            }
          }
        }

        break
      }
    }
  }

  return result
}