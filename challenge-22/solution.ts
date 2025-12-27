type Position = [number, number]

export function canEscape(maze: string[][]): boolean {
  const visited = maze.map(row => new Array(row.length).fill(false))

  let initialPosition: Position | undefined

  for (let i = 0; i < maze.length; i++) {
    for (let j = 0; j < maze[i].length; j++) {
      if (maze[i][j] === 'S') {
        initialPosition = [i, j]
        break
      }
    }

    if (initialPosition) break
  }

  if (!initialPosition) return false

  const queue: Position[] = [initialPosition]

  visited[initialPosition[0]][initialPosition[1]] = true

  while (queue.length > 0) {
    const pos = queue.shift()!
    const cell = maze[pos[0]][pos[1]]

    if (cell === 'E') {
      return true
    }

    const neighboors: Position[] = [
      [pos[0] - 1, pos[1]],
      [pos[0] + 1, pos[1]],
      [pos[0], pos[1] - 1],
      [pos[0], pos[1] + 1],
    ]

    for (const neighboor of neighboors) {
      const row = neighboor[0]
      const col = neighboor[1]

      if (
        row < 0 ||
        row >= maze.length ||
        col < 0 ||
        col >= maze[row].length
      ) {
        continue
      }

      const cell = maze[row][col]

      if (cell !== '#' && visited[row][col] === false) {
        visited[row][col] = true
        queue.push(neighboor)
      }
    }
  }

  return false
}
