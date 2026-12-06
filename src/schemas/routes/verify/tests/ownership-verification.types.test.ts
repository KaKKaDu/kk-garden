import { describe, expect, it } from '@jest/globals';
import { ownershipVerificationStatuses } from '../../../../types/ownership-verification.types.js';

describe('ownershipVerificationStatuses', () => {
  it('lists the three check results', () => {
    expect(ownershipVerificationStatuses).toEqual([
      'success',
      'failed',
      'blocked',
    ]);
  });
});
