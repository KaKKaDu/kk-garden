import { describe, expect, it } from '@jest/globals';
import { ProfileOwnerResponseSchema } from '../profile-get.schema.js';
import { avatarDelivery } from './fixtures.js';

const accent = { effectiveHex: '#7dbe5e' };

describe('ProfileOwnerResponseSchema', () => {
  it('accepts a profile that is not set up yet', () => {
    expect(
      ProfileOwnerResponseSchema.safeParse({
        configured: false,
        accent,
        avatar: null,
        lookupCode: null,
      }).success
    ).toBe(true);
  });

  it('accepts a set-up profile with a picture and a code', () => {
    expect(
      ProfileOwnerResponseSchema.safeParse({
        configured: true,
        displayName: 'Kira',
        bio: 'Gardener',
        accent,
        avatar: avatarDelivery,
        lookupCode: 'ABCDEFGHJKMNPQRS',
      }).success
    ).toBe(true);
  });

  it('rejects a name on a profile that is not set up', () => {
    expect(
      ProfileOwnerResponseSchema.safeParse({
        configured: false,
        displayName: 'Kira',
        accent,
        avatar: null,
        lookupCode: null,
      }).success
    ).toBe(false);
  });

  it('rejects a set-up profile without a name', () => {
    expect(
      ProfileOwnerResponseSchema.safeParse({
        configured: true,
        accent,
        avatar: null,
        lookupCode: null,
      }).success
    ).toBe(false);
  });
});
