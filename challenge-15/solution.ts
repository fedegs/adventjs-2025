type Data = Array<Record<string, string | number>>
type SortBy = string

export function drawTable(data: Data, sortBy: SortBy): string {
  const columnsWidth = Object.keys(data[0])
    .map(key => Math.max(...data.map(item => item[key].toString().length)))

  const sortedData = [...data].sort((a, b) => {
    const valA = a[sortBy]
    const valB = b[sortBy]

    if (typeof valA === 'number' && typeof valB === 'number') {
      return valA - valB
    }

    return valA.toString().localeCompare(valB.toString())
  })

  let separator = '+'
  let header = '|'

  for (let i = 0; i < columnsWidth.length; i++) {
    separator += '-'.repeat(columnsWidth[i] + 2) + '+'
    header += ' ' + String.fromCharCode(65 + i) + ' '.repeat(columnsWidth[i]) + '|'
  }

  let table = separator + '\n' + header + '\n' + separator + '\n'

  const keys = Object.keys(data[0])
  for (const row of sortedData) {
    table += '|'
    for (let i = 0; i < keys.length; i++) {
      const value = row[keys[i]].toString()
      table += ' ' + value.padEnd(columnsWidth[i]) + ' |'
    }
    table += '\n'
  }

  table += separator

  return table
}

console.log(drawTable(
  [
    { name: 'Charlie', city: 'New York' },
    { name: 'Alice', city: 'London' },
    { name: 'Bob', city: 'Paris' }
  ],
  'name'
))

// +---------+----------+
// | A       | B        |
// +---------+----------+
// | Alice   | London   |
// | Bob     | Paris    |
// | Charlie | New York |
// +---------+----------+