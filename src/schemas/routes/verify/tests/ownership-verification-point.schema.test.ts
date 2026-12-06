import { describe, expect, it } from '@jest/globals';
import { OwnershipVerificationPointSchema } from '../../../models/ownership-verification-point.schema.js';

describe('OwnershipVerificationPointSchema', () => {
  it('accepts each status', () => {
    ['success', 'failed', 'blocked'].forEach((status: string) => {
      expect(
        OwnershipVerificationPointSchema.safeParse({ status }).success
      ).toBe(true);
    });
  });

  it('accepts an optional error text', () => {
    expect(
      OwnershipVerificationPointSchema.parse({
        status: 'failed',
        error: 'Signature missing',
      })
    ).toEqual({ status: 'failed', error: 'Signature missing' });
  });

  it('rejects an unknown status', () => {
    expect(
      OwnershipVerificationPointSchema.safeParse({ status: 'passed' }).success
    ).toBe(false);
  });
});
