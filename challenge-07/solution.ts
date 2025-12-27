export function drawTree(height: number, ornament: string, frequency: number): string {
  const width = height * 2 - 1
  const middle = Math.floor(width / 2)
  let tree = ''
  let k = 0

  for (let i = 0; i < height; i++) {
    tree += ' '.repeat(middle - i)

    const n = (i + 1) * 2 - 1

    for (let j = 0; j < n; j++) {
      k++
      tree += k % frequency === 0 ? ornament : '*'
    }

    tree += '\n'
  }

  tree += ' '.repeat(middle) + '#'

  return tree
}