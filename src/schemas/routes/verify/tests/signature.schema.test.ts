import { describe, expect, it } from '@jest/globals';
import { SignatureSchema } from '../../../models/signature.schema.js';

const signature = {
  _id: 's1',
  value: 'abc123',
  visualisationId: 'v1',
  signatureProof: 'proof',
  createdAt: new Date('2026-12-06T10:00:00.000Z'),
};

describe('SignatureSchema', () => {
  it('accepts a stored signature', () => {
    expect(SignatureSchema.parse(signature)).toEqual(signature);
  });

  it('accepts a text creation date', () => {
    expect(
      SignatureSchema.safeParse({ ...signature, createdAt: '2026-12-06' })
        .success
    ).toBe(true);
  });

  it('rejects a signature without its garden', () => {
    const { visualisationId: _id, ...rest } = signature;

    expect(SignatureSchema.safeParse(rest).success).toBe(false);
  });

  it('rejects a creation date of another type', () => {
    expect(
      SignatureSchema.safeParse({ ...signature, createdAt: 1765015200000 })
        .success
    ).toBe(false);
  });
});
