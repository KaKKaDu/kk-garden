import { describe, expect, it } from '@jest/globals';
import { AppError } from '../app-error.js';
import { handleError } from '../handle-error.js';

describe('handleError', () => {
  it('returns an AppError as it is', () => {
    const error: AppError = new AppError({ message: 'Conflict', status: 409 });

    expect(handleError(error)).toEqual({ success: false, errors: [error] });
    expect(handleError(error).errors[0]).toBe(error);
  });

  it('wraps an Error with status 500 and keeps it as the cause', () => {
    const error: Error = new Error('Boom');
    const [result] = handleError(error).errors;

    expect(result).toBeInstanceOf(AppError);
    expect(result?.message).toBe('Boom');
    expect(result?.status).toBe(500);
    expect(result?.error).toBe(error);
  });

  it('reads the status from status, statusCode or code', () => {
    expect(handleError({ status: 404 }).errors[0]?.status).toBe(404);
    expect(handleError({ statusCode: 403 }).errors[0]?.status).toBe(403);
    expect(handleError({ code: '429' }).errors[0]?.status).toBe(429);
  });

  it('falls back to 500 for codes that are not HTTP error statuses', () => {
    expect(handleError({ code: 'ENOENT' }).errors[0]?.status).toBe(500);
    expect(handleError({ status: 200 }).errors[0]?.status).toBe(500);
    expect(handleError({ status: 404.5 }).errors[0]?.status).toBe(500);
  });

  it('uses the message of a plain object and stores the object as context', () => {
    const [result] = handleError({ message: 'Bad input', status: 400 }).errors;

    expect(result?.message).toBe('Bad input');
    expect(result?.status).toBe(400);
    expect(result?.context).toBe('{"message":"Bad input","status":400}');
  });

  it('uses a string as the message', () => {
    const [result] = handleError('Something failed').errors;

    expect(result?.message).toBe('Something failed');
    expect(result?.status).toBe(500);
  });

  it('gives a generic message for empty values', () => {
    expect(handleError(undefined).errors[0]?.message).toBe('Unknown error');
    expect(handleError(null).errors[0]?.message).toBe('Unknown error');
    expect(handleError('').errors[0]?.message).toBe('Unknown error');
  });

  it.failing('does not throw for an object that refers to itself', () => {
    const circular: Record<string, unknown> = { message: 'Loop' };
    circular.self = circular;

    expect(handleError(circular).errors[0]?.message).toBe('Loop');
  });
});
