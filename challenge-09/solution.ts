type Board = string
type Moves = string
type Result = 'fail' | 'crash' | 'success'
type Position = [number, number]

export function moveReno(board: Board, moves: Moves): Result {

  function findReno(board: string[]): Position | undefined {
    const rowIndex = board.findIndex(row => row.includes('@'))
    if (rowIndex === -1) return undefined

    const colIndex = board[rowIndex].indexOf('@')
    return [rowIndex, colIndex]
  }

  function move([row, col]: Position, move: string): Position {
    if (move === 'L') return [row, col - 1]
    if (move === 'R') return [row, col + 1]
    if (move === 'U') return [row - 1, col]
    if (move === 'D') return [row + 1, col]

    return [row, col]
  }

  function evaluate(board: string[], [r, c]: Position): Result | 'continue' {
    const char = board[r]?.[c]

    const results: Record<string, Result | 'continue'> = {
      '*': 'success',
      '#': 'crash',
      undefined: 'crash'
    }

    return results[char] ?? 'continue'
  }

  const arrayBoard = board
    .trim()
    .split('\n')

  let position = findReno(arrayBoard)

  if (!position) {
    return 'fail'
  }

  for (const m of moves) {
    position = move(position, m)
    const status = evaluate(arrayBoard, position)
    if (status !== 'continue') return status
  }

  return 'fail'
}

const board = `
.....
.*#.*
.@...
.....
`

console.log(moveReno(board, 'D'));      // ➞ 'fail'
console.log(moveReno(board, 'U'));      // ➞ 'success'
console.log(moveReno(board, 'RU'));     // ➞ 'crash'
console.log(moveReno(board, 'RRRUU'));  // ➞ 'success'
console.log(moveReno(board, 'DD'));     // ➞ 'crash'
console.log(moveReno(board, 'UUU'));    // ➞ 'success'
console.log(moveReno(board, 'RR'));
