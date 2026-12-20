import { test } from 'node:test';
import assert from 'node:assert/strict';
import { add, multiply } from '../src/calc.js';

test('add', () => {
  assert.equal(add(2, 3), 5);
});

test('multiply', () => {
  assert.equal(multiply(2, 3), 6);
  assert.equal(multiply(0, 5), 0);
  assert.equal(multiply(5, 0), 0);
  assert.equal(multiply(-2, 3), -6);
  assert.equal(multiply(-2, -3), 6);
});
