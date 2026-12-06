import { describe, expect, it } from '@jest/globals';
import { AppError } from '../app-error.js';

describe('AppError', () => {
  it('keeps the message, status, context and cause', () => {
    const cause: Error = new Error('cause');
    const error: AppError = new AppError({
      message: 'Not found',
      status: 404,
      context: { id: '1' },
      error: cause,
    });

    expect(error.message).toBe('Not found');
    expect(error.status).toBe(404);
    expect(error.context).toEqual({ id: '1' });
    expect(error.error).toBe(cause);
  });

  it('is an Error', () => {
    expect(new AppError({ message: 'x' })).toBeInstanceOf(Error);
  });

  it('marks 4xx statuses as client errors', () => {
    const error: AppError = new AppError({ message: 'x', status: 400 });

    expect(error.isClient).toBe(true);
    expect(error.isServer).toBe(false);
  });

  it('marks 5xx statuses as server errors', () => {
    const error: AppError = new AppError({ message: 'x', status: 503 });

    expect(error.isServer).toBe(true);
    expect(error.isClient).toBe(false);
  });

  it('is neither a client nor a server error without a status', () => {
    const error: AppError = new AppError({ message: 'x' });

    expect(error.isClient).toBe(false);
    expect(error.isServer).toBe(false);
  });

  it('treats the range limits correctly', () => {
    expect(new AppError({ message: 'x', status: 499 }).isClient).toBe(true);
    expect(new AppError({ message: 'x', status: 500 }).isClient).toBe(false);
    expect(new AppError({ message: 'x', status: 599 }).isServer).toBe(true);
    expect(new AppError({ message: 'x', status: 600 }).isServer).toBe(false);
  });
});
