export function decodeSantaPin(code: string): string | null {
  const encodedDigits = code.match(/\[[^\]]*\]/g) || []
  
  if (encodedDigits.length < 4) return null

  let decodedCode = ''

  encodedDigits.forEach(encodedDigit => {
    const digit = encodedDigit[1]
    
    if (digit === '<') {
      const last = decodedCode[decodedCode.length - 1] 
      decodedCode += last ?? ''
      return
    }

    let numericDigit = Number(digit)

    for (let i = 2; i < encodedDigit.length - 1; i++) {
      const operation = encodedDigit[i]

      if (operation === '+') {
        numericDigit++
      } else if (operation === '-') {
        numericDigit--
      }
    }

    numericDigit = (numericDigit % 10 + 10) % 10

    decodedCode += numericDigit
  })


  return decodedCode.length < 4 ? null : decodedCode
}

console.log(decodeSantaPin('[<][1][2][3]'))
// "3144"
