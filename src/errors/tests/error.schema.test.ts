import { describe, expect, it } from '@jest/globals';
import { ErrorSchema } from '../../schemas/errors/error.schema.js';

describe('ErrorSchema', () => {
  it('accepts a status and a message', () => {
    expect(
      ErrorSchema.safeParse({ statusCode: 404, message: 'Not found' }).success
    ).toBe(true);
  });

  it('accepts an optional context', () => {
    const result = ErrorSchema.safeParse({
      statusCode: 500,
      message: 'x',
      context: 'details',
    });

    expect(result.success).toBe(true);
    expect(result.data?.context).toBe('details');
  });

  it('rejects a missing message', () => {
    expect(ErrorSchema.safeParse({ statusCode: 404 }).success).toBe(false);
  });

  it('rejects a status given as text', () => {
    expect(
      ErrorSchema.safeParse({ statusCode: '404', message: 'x' }).success
    ).toBe(false);
  });

  it('drops unknown fields', () => {
    const result = ErrorSchema.safeParse({
      statusCode: 400,
      message: 'x',
      error: 'Bad Request',
    });

    expect(result.success).toBe(true);
    expect(result.data).toEqual({ statusCode: 400, message: 'x' });
  });
});
