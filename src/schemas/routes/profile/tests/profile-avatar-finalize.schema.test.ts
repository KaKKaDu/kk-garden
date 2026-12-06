import { describe, expect, it } from '@jest/globals';
import {
  ProfileAvatarFinalizeRequestSchema,
  ProfileAvatarFinalizeResponseSchema,
} from '../profile-avatar-finalize.schema.js';
import { avatarDelivery } from './fixtures.js';

describe('avatar finalize route schemas', () => {
  it('accepts an upload id', () => {
    expect(
      ProfileAvatarFinalizeRequestSchema.parse({ uploadId: 'up1' })
    ).toEqual({ uploadId: 'up1' });
  });

  it('rejects extra fields in the request', () => {
    expect(
      ProfileAvatarFinalizeRequestSchema.safeParse({
        uploadId: 'up1',
        userId: 'u2',
      }).success
    ).toBe(false);
  });

  it('answers with the new picture', () => {
    expect(
      ProfileAvatarFinalizeResponseSchema.safeParse({ avatar: avatarDelivery })
        .success
    ).toBe(true);
    expect(
      ProfileAvatarFinalizeResponseSchema.safeParse({ avatar: null }).success
    ).toBe(false);
  });
});
