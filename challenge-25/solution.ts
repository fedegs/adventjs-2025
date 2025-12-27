export function execute(code: string): number {

  function buildJumps(code: string): Map<number, number> {
    const jumps = new Map<number, number>()
    const stack: number[] = []

    for (let i = 0; i < code.length; i++) {
      const char = code[i]

      if (char === '[' || char === '{') {
        stack.push(i)
      } else if (char === ']' || char === '}') {
        const start = stack.pop()!
        jumps.set(start, i)
        jumps.set(i, start)
      }
    }

    return jumps
  }

  function handleArithmetic(
    instruction: string,
    ip: number,
    value: number
  ): [number, number] | null {

    if (instruction === '+') return [ip + 1, value + 1]
    if (instruction === '-') return [ip + 1, value - 1]

    return null
  }

  function handleLoop(
    instruction: string,
    ip: number,
    value: number,
    jumps: Map<number, number>
  ): [number, number] | null {

    const shouldJump =
      (instruction === '[' && value === 0) ||
      (instruction === ']' && value !== 0)

    return shouldJump ? [jumps.get(ip)! + 1, value] : null
  }

  function handleConditional(
    instruction: string,
    ip: number,
    value: number,
    jumps: Map<number, number>
  ): [number, number] | null {

    return instruction === '{' && value === 0
      ? [jumps.get(ip)! + 1, value]
      : null
  }

  function step(
    instruction: string,
    ip: number,
    value: number,
    jumps: Map<number, number>
  ): [number, number] {

    const handlers: Record<string, () => [number, number] | null> = {
      '+': () => handleArithmetic(instruction, ip, value),
      '-': () => handleArithmetic(instruction, ip, value),
      '[': () => handleLoop(instruction, ip, value, jumps),
      ']': () => handleLoop(instruction, ip, value, jumps),
      '{': () => handleConditional(instruction, ip, value, jumps),
    }

    const result = handlers[instruction]?.()
    return result ?? [ip + 1, value]
  }

  let value = 0
  let ip = 0
  const jumps = buildJumps(code)

  while (ip < code.length) {
    ;[ip, value] = step(code[ip], ip, value, jumps)
  }

  return value
}
