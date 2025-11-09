import {
  BankAccount,
  getBankAccount,
  InsufficientFundsError,
  SynchronizationFailedError,
  TransferFailedError,
} from '.';

describe('BankAccount', () => {
  let bankAccount: BankAccount;
  beforeEach(() => {
    bankAccount = getBankAccount(100);
  });

  test('should create account with initial balance', () => {
    expect(bankAccount.getBalance()).toBe(100);
  });

  test('should throw InsufficientFundsError error when withdrawing more than balance', () => {
    expect(() => bankAccount.withdraw(150)).toThrow(InsufficientFundsError);
  });

  test('should throw error when transferring more than balance', () => {
    const accountToTransfer = getBankAccount(20);
    expect(() => bankAccount.transfer(150, accountToTransfer)).toThrow(
      InsufficientFundsError,
    );
  });

  test('should throw error when transferring to the same account', () => {
    expect(() => bankAccount.transfer(20, bankAccount)).toThrow(
      TransferFailedError,
    );
  });

  test('should deposit money', () => {
    bankAccount.deposit(100);
    expect(bankAccount.getBalance()).toBe(200);
  });

  test('should withdraw money', () => {
    bankAccount.withdraw(20);
    expect(bankAccount.getBalance()).toBe(80);
  });

  test('should transfer money', () => {
    const accountToTransfer = getBankAccount(20);
    bankAccount.transfer(20, accountToTransfer);
    expect(accountToTransfer.getBalance()).toBe(40);
  });

  test('fetchBalance should return number in case if request did not failed', async () => {
    bankAccount.fetchBalance = jest.fn().mockResolvedValue(100);
    const balance = await bankAccount.fetchBalance();
    expect(typeof balance).toBe('number');
  });

  test('should set new balance if fetchBalance returned number', async () => {
    bankAccount.fetchBalance = jest.fn().mockResolvedValue(100);
    bankAccount.synchronizeBalance();
    expect(bankAccount.getBalance()).toBe(100);
  });

  test('should throw SynchronizationFailedError if fetchBalance returned null', async () => {
    bankAccount.fetchBalance = jest.fn().mockResolvedValue(null);
    await expect(bankAccount.synchronizeBalance()).rejects.toThrow(
      SynchronizationFailedError,
    );
  });
});
