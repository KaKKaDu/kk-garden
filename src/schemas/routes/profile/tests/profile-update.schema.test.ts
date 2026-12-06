import { describe, expect, it } from '@jest/globals';
import { ProfileUpdateRequestSchema } from '../profile-update.schema.js';

describe('ProfileUpdateRequestSchema', () => {
  it('accepts any one field', () => {
    expect(
      ProfileUpdateRequestSchema.safeParse({ displayName: 'Kira' }).success
    ).toBe(true);
    expect(ProfileUpdateRequestSchema.safeParse({ bio: 'Hello' }).success).toBe(
      true
    );
    expect(
      ProfileUpdateRequestSchema.safeParse({ accentHex: '#112233' }).success
    ).toBe(true);
  });

  it('accepts null to clear the bio or the colour', () => {
    expect(
      ProfileUpdateRequestSchema.parse({ bio: null, accentHex: null })
    ).toEqual({
      bio: null,
      accentHex: null,
    });
  });

  it('rejects an empty update', () => {
    expect(ProfileUpdateRequestSchema.safeParse({}).success).toBe(false);
  });

  it('rejects null as a name', () => {
    expect(
      ProfileUpdateRequestSchema.safeParse({ displayName: null }).success
    ).toBe(false);
  });

  it('rejects fields that cannot be changed here', () => {
    expect(
      ProfileUpdateRequestSchema.safeParse({ lookupCode: 'ABCDEFGHJKMNPQRS' })
        .success
    ).toBe(false);
  });
});
