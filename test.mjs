import assert from 'node:assert/strict';
import { parseOperands, calculate } from './app.js';

const cases = [
  ['parse valid', parseOperands('2', '3'), { ok: true, a: 2, b: 3 }],
  ['parse empty', parseOperands('', '3'), { ok: false, error: 'Bitte beide Felder ausfüllen.' }],
  ['parse invalid', parseOperands('x', '3'), { ok: false, error: 'Bitte gültige Zahlen eingeben.' }],
  ['add', calculate('add', 2, 3), { ok: true, value: 5 }],
  ['sub', calculate('sub', 5, 2), { ok: true, value: 3 }],
  ['mul', calculate('mul', 2, 4), { ok: true, value: 8 }],
  ['div', calculate('div', 8, 2), { ok: true, value: 4 }],
  ['div zero', calculate('div', 8, 0), { ok: false, error: 'Division durch 0 ist nicht erlaubt.' }],
];

for (const [name, actual, expected] of cases) {
  assert.deepEqual(actual, expected, name);
}

console.log('MiniTaRe tests passed');
