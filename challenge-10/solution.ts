export function maxDepth (s: string): number {
  const stack = []
  let maxSize = 0

  for (const bracket of s) {
    if (bracket === '[') {
      stack.push('[')
      const length = stack.length
      
      if (maxSize < length) {
        maxSize = length
      }
    }

    if (bracket === ']') {
      const item = stack.pop()

      if (!item) return -1
    }
  }

  return stack.length === 0 ? maxSize : -1
}