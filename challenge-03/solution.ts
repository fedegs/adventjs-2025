export function drawGift(size: number, symbol: string): string {
  if (size < 2) return ''

  let gift = symbol.repeat(size) + '\n'

  for (let i = 0; i < size - 2; i++) {
    gift += symbol + ' '.repeat(size - 2) + symbol + '\n'
  }
  
  gift += symbol.repeat(size)

  return gift
}