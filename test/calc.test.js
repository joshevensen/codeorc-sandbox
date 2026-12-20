import { test } from 'node:test';
import assert from 'node:assert/strict';
import { add, subtract, multiply, calculate } from '../src/calc.js';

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

test('calculate adds with +', () => {
  assert.equal(calculate('+', 2, 3), 5);
});

test('calculate subtracts with -', () => {
  assert.equal(calculate('-', 5, 3), 2);
});

test('calculate throws on unknown op', () => {
  assert.throws(() => calculate('*', 2, 3), /Unknown operator/);
});
