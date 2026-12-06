import { describe, expect, it } from '@jest/globals';
import { ProfileAvatarDeleteResponseSchema } from '../profile-avatar-delete.schema.js';

describe('ProfileAvatarDeleteResponseSchema', () => {
  it('accepts a successful answer', () => {
    expect(
      ProfileAvatarDeleteResponseSchema.safeParse({ success: true }).success
    ).toBe(true);
  });

  it('rejects a failed answer and extra fields', () => {
    expect(
      ProfileAvatarDeleteResponseSchema.safeParse({ success: false }).success
    ).toBe(false);
    expect(
      ProfileAvatarDeleteResponseSchema.safeParse({
        success: true,
        avatar: null,
      }).success
    ).toBe(false);
  });
});
