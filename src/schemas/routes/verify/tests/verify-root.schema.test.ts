import { describe, expect, it } from '@jest/globals';
import { VerifyRootResponseSchema } from '../verify-root.schema.js';
import { createVerificationResult } from './fixtures.js';

const response = {
  success: true,
  percentage: 71,
  data: createVerificationResult(),
};

describe('VerifyRootResponseSchema', () => {
  it('accepts a score and the seven checks', () => {
    expect(VerifyRootResponseSchema.safeParse(response).success).toBe(true);
  });

  it('accepts scores from 0 to 100', () => {
    expect(
      VerifyRootResponseSchema.safeParse({ ...response, percentage: 0 }).success
    ).toBe(true);
    expect(
      VerifyRootResponseSchema.safeParse({ ...response, percentage: 100 })
        .success
    ).toBe(true);
  });

  it('rejects scores out of range', () => {
    expect(
      VerifyRootResponseSchema.safeParse({ ...response, percentage: -1 })
        .success
    ).toBe(false);
    expect(
      VerifyRootResponseSchema.safeParse({ ...response, percentage: 101 })
        .success
    ).toBe(false);
  });

  it('rejects a score that is not a whole number', () => {
    expect(
      VerifyRootResponseSchema.safeParse({ ...response, percentage: 71.4 })
        .success
    ).toBe(false);
  });
});
