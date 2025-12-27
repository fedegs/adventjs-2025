type Gift = string | number | boolean
type Workshop = Record<string, any>
type Path = string[]

export function findGiftPath(workshop: Workshop, gift: Gift): Path {
  const stack: Array<{ node: any; path: Path }> = [
    { node: workshop, path: [] }
  ]

  while (stack.length > 0) {
    const { node, path } = stack.pop()!

    for (const [key, value] of Object.entries(node)) {
      const currentPath = [...path, key]

      if (value === gift) {
        return currentPath
      }

      if (value && typeof value === 'object') {
        stack.push({ node: value, path: currentPath })
      }
    }
  }

  return []
}
