export function manufactureGifts(
  giftsToProduce: Array<{ toy: string, quantity: number }>
): string[] {
  return giftsToProduce.flatMap(gift => (
    gift.quantity >= 0 
    ? Array(gift.quantity).fill(gift.toy) 
    : []
  ))
}