export function revealSantaRoute(routes: string[][]): string[] {
  const originDestiny: Map<string, string> = new Map()

  routes.forEach(r => {
    originDestiny.set(r[0], r[1])
  })

  const finalRoute: string[] = []

  let current = routes[0][0]
  finalRoute.push(current)

  let next = originDestiny.get(current)

  while (next !== undefined) {
    finalRoute.push(next)
    current = next
    next = originDestiny.get(current)
  }

  return finalRoute
}

console.log(revealSantaRoute([
  ['MEX', 'CAN'],
  ['UK', 'GER'],
  ['CAN', 'UK']
]))