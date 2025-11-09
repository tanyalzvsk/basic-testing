import { simpleCalculator, Action } from './index';

const testCases = [
  { a: 1, b: 2, action: Action.Add, expected: 3 },
  { a: 2, b: 2, action: Action.Add, expected: 4 },
  { a: 3, b: 2, action: Action.Add, expected: 5 },
  { a: 1, b: 2, action: Action.Subtract, expected: -1 },
  { a: 3, b: 2, action: Action.Subtract, expected: 1 },
  { a: 8, b: 2, action: Action.Subtract, expected: 6 },
  { a: 3, b: 2, action: Action.Multiply, expected: 6 },
  { a: 3, b: 3, action: Action.Multiply, expected: 9 },
  { a: 12, b: 2, action: Action.Multiply, expected: 24 },
  { a: 4, b: 2, action: Action.Divide, expected: 2 },
  { a: 3, b: -3, action: Action.Divide, expected: -1 },
  { a: 12, b: 2, action: Action.Divide, expected: 6 },
  { a: 3, b: 2, action: Action.Exponentiate, expected: 9 },
  { a: 3, b: 3, action: Action.Exponentiate, expected: 27 },
  { a: 3, b: 4, action: Action.Exponentiate, expected: 81 },
];

const invalidCases = [
  { a: 2, b: 3, action: 'among us action' },
  { a: 2, b: undefined, action: Action.Add },
  { a: 'heyy', b: 'hello', action: Action.Add },
  { a: 2, b: 3 },
];

describe('simpleCalculator', () => {
  test.each(testCases)(
    'should return correct calculated (add, subtract, multiply, divide) values ',
    ({ a, b, action, expected }) => {
      expect(simpleCalculator({ a, b, action })).toBe(expected);
    },
  );
  test.each(invalidCases)(
    'should return null for invalid arguments and actions',
    ({ a, b, action }) => {
      expect(simpleCalculator({ a, b, action })).toBeNull();
    },
  );
});
