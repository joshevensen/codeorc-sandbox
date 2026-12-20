import { test } from 'node:test';
import assert from 'node:assert/strict';
import { add, subtract, multiply } from '../src/calc.js';

test('add', () => {
  assert.equal(add(2, 3), 5);
});

test('subtract returns a positive result', () => {
  assert.equal(subtract(5, 3), 2);
});

test('subtract returns a negative result', () => {
  assert.equal(subtract(3, 5), -2);
});

test('multiply', () => {
  assert.equal(multiply(2, 3), 6);
  assert.equal(multiply(0, 5), 0);
  assert.equal(multiply(5, 0), 0);
  assert.equal(multiply(-2, 3), -6);
  assert.equal(multiply(-2, -3), 6);
});
