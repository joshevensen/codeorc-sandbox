import { test } from 'node:test';
import assert from 'node:assert/strict';
import { add, subtract, multiply, divide, calculate } from '../src/calc.js';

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

test('divide', () => {
  assert.equal(divide(6, 3), 2);
  assert.equal(divide(1, 4), 0.25);
  assert.equal(divide(-6, 3), -2);
  assert.equal(divide(0, 5), 0);
});

test('divide throws RangeError on division by zero', () => {
  assert.throws(() => divide(1, 0), RangeError);
  assert.throws(() => divide(0, 0), RangeError);
});

test('functions reject non-finite or non-number inputs', () => {
  for (const fn of [add, subtract, multiply, divide]) {
    for (const bad of ['2', null, undefined, NaN, Infinity, -Infinity, {}]) {
      assert.throws(() => fn(bad, 1), TypeError);
      assert.throws(() => fn(1, bad), TypeError);
    }
  }
});
