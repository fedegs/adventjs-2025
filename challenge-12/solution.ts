export function elfBattle(elf1: string, elf2: string): number {
  let elf1Life = 3
  let elf2Life = 3

  function getDamage(attack: string, defense: string): number {
    if (attack === 'F') return 2
    if (attack === 'A' && defense !== 'B') return 1
    return 0
  }

  function checkWinner(life1: number, life2: number): number | null {
    if (life1 <= 0 && life2 <= 0) return 0
    
    if (life1 <= 0) return 2
    
    if (life2 <= 0) return 1

    return null
  }

  const rounds = Math.min(elf1.length, elf2.length)
  for (let round = 0; round < rounds; round++) {
    const movementElf1 = elf1[round]
    const movementElf2 = elf2[round]

    elf1Life -= getDamage(movementElf2, movementElf1)
    elf2Life -= getDamage(movementElf1, movementElf2)

    const result = checkWinner(elf1Life, elf2Life)

    if (result !== null) return result
  }

  if (elf1Life === elf2Life) return 0

  return elf1Life > elf2Life ? 1 : 2
}

console.log(elfBattle('A', 'B'))
// Ronda 1: A vs B -> Elfo 2 bloquea
// Resultado: Elfo 1 = 3 de vida
//            Elfo 2 = 3 de vida
// → 0

console.log(elfBattle('F', 'B'))
// Ronda 1: F vs B -> Elfo 2 recibe 2 de daño (F no se bloquea)
// Resultado: Elfo 1 = 3 de vida
//            Elfo 2 = 1 de vida
// → 1

console.log(elfBattle('AAB', 'BBA'))
// R1: A vs B → Elfo 2 bloquea
// R2: A vs B → Elfo 2 bloquea
// R3: B vs A → Elfo 1 bloquea
// Resultado: Elfo 1 = 3, Elfo 2 = 3
// → 0

console.log(elfBattle('AFA', 'BBA'))
// R1: A vs B → Elfo 2 bloquea
// R2: F vs B → Elfo 2 recibe 2 de daño (F no se bloquea)
// R3: A vs A → ambos -1
// Resultado: Elfo 1 = 2, Elfo 2 = 0
// → 1
