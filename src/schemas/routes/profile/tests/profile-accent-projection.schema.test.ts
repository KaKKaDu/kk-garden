import { describe, expect, it } from '@jest/globals';
import { ProfileAccentProjectionSchema } from '../../../models/profile-accent-projection.schema.js';

describe('ProfileAccentProjectionSchema', () => {
  it('accepts an effective colour with an optional custom one', () => {
    expect(
      ProfileAccentProjectionSchema.parse({ effectiveHex: '#7DBE5E' })
    ).toEqual({
      effectiveHex: '#7dbe5e',
    });
    expect(
      ProfileAccentProjectionSchema.safeParse({
        customHex: '#112233',
        effectiveHex: '#112233',
      }).success
    ).toBe(true);
  });

  it('rejects a missing effective colour', () => {
    expect(
      ProfileAccentProjectionSchema.safeParse({ customHex: '#112233' }).success
    ).toBe(false);
  });

  it('rejects unknown fields', () => {
    expect(
      ProfileAccentProjectionSchema.safeParse({
        effectiveHex: '#112233',
        palette: {},
      }).success
    ).toBe(false);
  });
});
