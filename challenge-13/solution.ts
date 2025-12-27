type Factory = string[]
type Result = 'completed' | 'broken' | 'loop'
type Position = [number, number]

export function runFactory(factory: Factory): Result {
  let position: Position = [0, 0]
  const visited = new Set<string>()
  visited.add(position.join(','))

  function getNextPosition(pos: Position, move: string): Position {
    if (move === '>') return [pos[0], pos[1] + 1]
    if (move === '<') return [pos[0], pos[1] - 1]
    if (move === '^') return [pos[0] - 1, pos[1]]
    if (move === 'v') return [pos[0] + 1, pos[1]]
    return pos
  }

  while (true) {
    const move = factory[position[0]]?.[position[1]]
    if (move === undefined) return 'broken'
    if (move === '.') return 'completed'

    position = getNextPosition(position, move)
    const posKey = position.join(',')
    if (visited.has(posKey)) return 'loop'
    visited.add(posKey)
  }
}
