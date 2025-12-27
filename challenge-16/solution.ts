type Gifts = number[]
type MaxWeight = number
type Result = number | null

export function packGifts(gifts: Gifts, maxWeight: MaxWeight): Result {
  if (gifts.length === 0) return 0

  let sleighs = 1
  let acc = 0

  for (const gift of gifts) {
    if (gift > maxWeight) return null

    if (acc + gift > maxWeight) {
      sleighs++
      acc = gift
    } else {
      acc += gift
    }
  }

  return sleighs
}

console.log(packGifts([1, 2, 3, 4, 5], 10))
// 2 trineos
// Trineo 1: 2 + 3 = 5
// Trineo 2: 4 + 1 = 5