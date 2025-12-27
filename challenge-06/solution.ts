export type Glove = { hand: 'L' | 'R'; color: string }

export function matchGloves(gloves: Glove[]): string[] {
  const result: string[] = []

  const appearances: Record<string, {left: number, right: number}> = {}
  
  for (const { hand, color } of gloves) {
    if (!appearances[color]) {
      appearances[color] = { left: 0, right: 0 };
    }

    if (hand === 'R') appearances[color].right++;
    if (hand === 'L') appearances[color].left++;
  }

  for (const color in appearances) {
    const { left, right } = appearances[color];
    const pairs = Math.min(left, right);
    for (let i = 0; i < pairs; i++) {
      result.push(color);
    }
  }

  return result
}

console.log(matchGloves([
  { hand: 'R', color: 'green' },
  { hand: 'L', color: 'red' },
  { hand: 'R', color: 'red' },
  { hand: 'L', color: 'green' },
  { hand: 'L', color: 'red' }
]))