import { describe, it, expect } from 'vitest';
import { drawTable } from './solution.js';

describe('Challenge 15', () => {
  it('should draw a table sorted by name', () => {
    const data = [
      { name: 'Charlie', city: 'New York' },
      { name: 'Alice', city: 'London' },
      { name: 'Bob', city: 'Paris' }
    ];
    const expected =
      `+---------+----------+
| A       | B        |
+---------+----------+
| Alice   | London   |
| Bob     | Paris    |
| Charlie | New York |
+---------+----------+`;
    expect(drawTable(data, 'name')).toBe(expected);
  });

  it('should draw a table sorted by quantity', () => {
    const data = [
      { gift: 'Book', quantity: 5 },
      { gift: 'Music CD', quantity: 1 },
      { gift: 'Doll', quantity: 10 }
    ];
    const expected =
      `+----------+----+
| A        | B  |
+----------+----+
| Music CD | 1  |
| Book     | 5  |
| Doll     | 10 |
+----------+----+`;
    expect(drawTable(data, 'quantity')).toBe(expected);
  });
});
