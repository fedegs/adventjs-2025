export function findUniqueToy(toy: string): string {
  const counts: Record<string, number> = {}
  const lower = toy.toLowerCase()

  for (const char of lower) {
    counts[char] = (counts[char] ?? 0) + 1
  }

  for (let i = 0; i < toy.length; i++) {
    if (counts[lower[i]] === 1) {
      return toy[i]
    }
  }

  return ''
}

console.log(findUniqueToy('Gift')) // G

console.log(findUniqueToy('reindeeR')) // i