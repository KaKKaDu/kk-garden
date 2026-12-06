import { describe, expect, it } from '@jest/globals';
import { GardenProfileResponseSchema } from '../profile-garden-view.schema.js';
import { avatarDelivery } from './fixtures.js';

const profile = {
  displayName: 'Kira',
  accent: { effectiveHex: '#7dbe5e' },
  avatar: avatarDelivery,
};

describe('GardenProfileResponseSchema', () => {
  it('accepts an owner with a picture', () => {
    expect(GardenProfileResponseSchema.safeParse(profile).success).toBe(true);
  });

  it('accepts no picture, no bio and no code', () => {
    expect(
      GardenProfileResponseSchema.safeParse({
        ...profile,
        avatar: null,
        lookupCode: null,
      }).success
    ).toBe(true);
  });

  it('rejects a missing accent', () => {
    const { accent: _accent, ...rest } = profile;

    expect(GardenProfileResponseSchema.safeParse(rest).success).toBe(false);
  });
});
