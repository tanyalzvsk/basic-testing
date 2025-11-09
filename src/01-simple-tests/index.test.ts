// Uncomment the code below and write your tests
// import { simpleCalculator, Action } from './index';

import { Action, simpleCalculator } from '../01-simple-tests';

describe('simpleCalculator tests', () => {
  test('should add two numbers', () => {
    const input = { a: 3, b: 5, action: Action.Add };
    const expectedResult = 8;
    const result = simpleCalculator(input);
    expect(result).toBe(expectedResult);
  });

  test('should subtract two numbers', () => {
    const input = { a: 3, b: 5, action: Action.Subtract };
    const expectedResult = -2;
    const result = simpleCalculator(input);
    expect(result).toBe(expectedResult);
  });

  test('should multiply two numbers', () => {
    const input = { a: 3, b: 5, action: Action.Multiply };
    const expectedResult = 15;
    const result = simpleCalculator(input);
    expect(result).toBe(expectedResult);
  });

  test('should divide two numbers', () => {
    const input = { a: 15, b: 5, action: Action.Divide };
    const expectedResult = 3;
    const result = simpleCalculator(input);
    expect(result).toBe(expectedResult);
  });

  test('should exponentiate two numbers', () => {
    const input = { a: 3, b: 5, action: Action.Exponentiate };
    const expectedResult = 243;
    const result = simpleCalculator(input);
    expect(result).toBe(expectedResult);
  });

  test('should return null for invalid action', () => {
    const input = { a: 2, b: 3, action: 'among us action' };
    const result = simpleCalculator(input);
    expect(result).toBeNull();
  });

  test('should return null for invalid arguments', () => {
    const input = { a: 'hello', b: 'olleh', action: Action.Add };
    const result = simpleCalculator(input);
    expect(result).toBeNull();
  });
});
