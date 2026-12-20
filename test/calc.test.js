import { test } from 'node:test';
import assert from 'node:assert/strict';
import { add, subtract } from '../src/calc.js';

test('add', () => {
  assert.equal(add(2, 3), 5);
});

test('subtract returns a positive result', () => {
  assert.equal(subtract(5, 3), 2);
});

test('subtract returns a negative result', () => {
  assert.equal(subtract(3, 5), -2);
});
