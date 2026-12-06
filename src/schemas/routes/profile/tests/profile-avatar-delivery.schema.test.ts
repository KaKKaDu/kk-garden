import { describe, expect, it } from '@jest/globals';
import { ProfileAvatarDeliverySchema } from '../../../models/profile-avatar-delivery.schema.js';
import { avatarDelivery } from './fixtures.js';

describe('ProfileAvatarDeliverySchema', () => {
  it('accepts a URL with its expiry time', () => {
    expect(ProfileAvatarDeliverySchema.parse(avatarDelivery)).toEqual(
      avatarDelivery
    );
  });

  it('rejects an invalid URL', () => {
    expect(
      ProfileAvatarDeliverySchema.safeParse({
        ...avatarDelivery,
        url: 'avatar.webp',
      }).success
    ).toBe(false);
  });

  it('rejects an expiry time that is not ISO', () => {
    expect(
      ProfileAvatarDeliverySchema.safeParse({
        ...avatarDelivery,
        expiresAt: 'tomorrow',
      }).success
    ).toBe(false);
  });
});
