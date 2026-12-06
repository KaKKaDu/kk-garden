import { describe, expect, it } from '@jest/globals';
import { OwnershipVerificationResultSchema } from '../../../models/ownership-verification-result.schema.js';
import { createVerificationResult } from './fixtures.js';

describe('OwnershipVerificationResultSchema', () => {
  it('accepts all seven checks', () => {
    expect(
      OwnershipVerificationResultSchema.safeParse(createVerificationResult())
        .success
    ).toBe(true);
  });

  it('rejects a result with a missing check', () => {
    const { visualisationVerified: _check, ...result } =
      createVerificationResult();

    expect(OwnershipVerificationResultSchema.safeParse(result).success).toBe(
      false
    );
  });

  it('rejects a check with an unknown status', () => {
    const result = {
      ...createVerificationResult(),
      userExists: { status: 'unknown' },
    };

    expect(OwnershipVerificationResultSchema.safeParse(result).success).toBe(
      false
    );
  });
});
