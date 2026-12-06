import { describe, expect, it } from '@jest/globals';
import { OwnershipSchema } from '../../../models/ownership.schema.js';

const ownership = {
  _id: 'o1',
  userId: 'u1',
  signatureId: 's1',
  ownershipProof: 'proof',
  assignedAt: '2026-12-06T10:00:00.000Z',
};

describe('OwnershipSchema', () => {
  it('accepts a stored ownership', () => {
    expect(OwnershipSchema.parse(ownership)).toEqual(ownership);
  });

  it('accepts a Date object as the assignment date', () => {
    expect(
      OwnershipSchema.safeParse({ ...ownership, assignedAt: new Date() })
        .success
    ).toBe(true);
  });

  it('rejects an ownership without a proof', () => {
    const { ownershipProof: _proof, ...rest } = ownership;

    expect(OwnershipSchema.safeParse(rest).success).toBe(false);
  });

  it('rejects an ownership without the Mongo _id', () => {
    const { _id, ...rest } = ownership;

    expect(OwnershipSchema.safeParse(rest).success).toBe(false);
  });
});
