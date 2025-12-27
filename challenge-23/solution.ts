type Position = [number, number]

export function minStepsToDeliver(map: string[][]): number {
  const distances: number[][] = map.map(row => new Array(row.length).fill(Infinity))

  let initialPosition: Position | undefined
  let gCounter = 0

  for (let i = 0; i < map.length; i++) {
    for (let j = 0; j < map[i].length; j++) {
      if (map[i][j] === 'S') {
        initialPosition = [i, j]
      }

      if (map[i][j] === 'G') {
        gCounter++
      }
    }
  }

  if (!initialPosition) return -1

  const queue: Position[] = [initialPosition]
  distances[initialPosition[0]][initialPosition[1]] = 0

  let gReached = 0
  let gDistances = 0

  while (queue.length > 0) {
    const [row, col] = queue.shift()!
    const cell = map[row][col]

    if (cell === 'G') {
      gReached++
      gDistances += distances[row][col]
    }

    const neighbors: Position[] = [
      [row - 1, col],
      [row + 1, col],
      [row, col - 1],
      [row, col + 1],
    ]

    for (const [nRow, nCol] of neighbors) {
      if (
        nRow < 0 ||
        nRow >= map.length ||
        nCol < 0 ||
        nCol >= map[nRow].length
      ) {
        continue
      }

      const nCell = map[nRow][nCol]

      if (nCell === '#' || distances[nRow][nCol] !== Infinity) {
        continue
      }

      distances[nRow][nCol] = distances[row][col] + 1
      queue.push([nRow, nCol])
    }
  }

  if (gCounter !== gReached) return -1

  return gDistances
}

console.log(minStepsToDeliver([
  ['S', '.', 'G'],
  ['.', '#', '.'],
  ['G', '.', '.']
]))