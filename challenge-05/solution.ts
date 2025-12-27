type ElfDateTime =
  `${number}*${number}*${number}@${number}|${number}|${number} NP`

export function timeUntilTakeOff(
  fromTime: ElfDateTime,
  takeOffTime: ElfDateTime
): number {
  const elfDateTimeToDate = (time: ElfDateTime): Date => {
    const year = time.substring(0, 4)
    const month = time.substring(5, 7)
    const day = time.substring(8, 10)
    const hours = time.substring(11, 13)
    const minutes = time.substring(14, 16)
    const seconds = time.substring(17, 19)
    const ISOString = `${year}-${month}-${day}T${hours}:${minutes}:${seconds}Z`

    return new Date(ISOString)
  }
  const from = elfDateTimeToDate(fromTime)
  const takeOff = elfDateTimeToDate(takeOffTime)

  const diffInSeconds = (takeOff.getTime() - from.getTime()) / 1000

  return Math.floor(diffInSeconds)
}
