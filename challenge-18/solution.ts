export function hasFourInARow(board: string[][]): boolean {
  const rows = board.length
  const cols = board[0]?.length ?? 0

  const prevCol: (string | null)[] = Array(cols).fill(null)
  const countCol: number[] = Array(cols).fill(0)

  const prevDiag1 = new Map<number, string | null>()
  const countDiag1 = new Map<number, number>()

  const prevDiag2 = new Map<number, string | null>()
  const countDiag2 = new Map<number, number>()

  function step(
    item: string,
    prev: string | null,
    count: number
  ) {
    if (item === '.') return { prev: null, count: 0, win: false }
    if (item !== prev) return { prev: item, count: 1, win: false }

    const newCount = count + 1
    return { prev, count: newCount, win: newCount >= 4 }
  }

  for (let i = 0; i < rows; i++) {
    let prevRow: string | null = null
    let countRow = 0

    for (let j = 0; j < cols; j++) {
      const item = board[i][j]

      const row = step(item, prevRow, countRow)
      prevRow = row.prev
      countRow = row.count
      if (row.win) return true

      const col = step(item, prevCol[j], countCol[j])
      prevCol[j] = col.prev
      countCol[j] = col.count
      if (col.win) return true

      const d1 = i - j
      const diag1 = step(
        item,
        prevDiag1.get(d1) ?? null,
        countDiag1.get(d1) ?? 0
      )
      prevDiag1.set(d1, diag1.prev)
      countDiag1.set(d1, diag1.count)
      if (diag1.win) return true

      const d2 = i + j
      const diag2 = step(
        item,
        prevDiag2.get(d2) ?? null,
        countDiag2.get(d2) ?? 0
      )
      prevDiag2.set(d2, diag2.prev)
      countDiag2.set(d2, diag2.count)
      if (diag2.win) return true
    }
  }

  return false
}
