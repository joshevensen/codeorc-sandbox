function assertNumbers(a, b) {
  for (const n of [a, b]) {
    if (typeof n !== 'number' || !Number.isFinite(n)) {
      throw new TypeError(`Expected a finite number, got ${String(n)}`);
    }
  }
}

export function add(a, b) {
  assertNumbers(a, b);
  return a + b;
}

export function subtract(a, b) {
  assertNumbers(a, b);
  return a - b;
}

export function multiply(a, b) {
  assertNumbers(a, b);
  return a * b;
}

export function divide(a, b) {
  assertNumbers(a, b);
  if (b === 0) {
    throw new RangeError('Division by zero');
  }
  return a / b;
}

export function calculate(op, a, b) {
  switch (op) {
    case '+':
      return add(a, b);
    case '-':
      return subtract(a, b);
    default:
      throw new Error(`Unknown operator: ${op}`);
  }
}
