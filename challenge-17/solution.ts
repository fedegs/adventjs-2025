export function hasFourLights(board: string[][]): boolean {
  const rows = board.length
  const cols = board[0]?.length ?? 0

  const prevCol: (string | null)[] = Array(cols).fill(null)
  const countCol: number[] = Array(cols).fill(0)

  function update(
    item: string,
    prev: string | null,
    count: number
  ): [string | null, number] {
    if (item === '.') return [null, 0]
    if (item !== prev) return [item, 1]
    return [prev, count + 1]
  }

  for (let i = 0; i < rows; i++) {
    let prevRow: string | null = null
    let countRow = 0

    for (let j = 0; j < cols; j++) {
      const item = board[i][j]

      const [newPrevRow, newCountRow] =
        update(item, prevRow, countRow)
      prevRow = newPrevRow
      countRow = newCountRow

      const [newPrevCol, newCountCol] =
        update(item, prevCol[j], countCol[j])
      prevCol[j] = newPrevCol
      countCol[j] = newCountCol

      if (countRow >= 4 || countCol[j] >= 4) return true
    }
  }

  return false
}