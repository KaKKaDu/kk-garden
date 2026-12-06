import { describe, expect, it } from '@jest/globals';
import { UserSchema } from '../../../models/user.schema.js';

const user = {
  _id: 'u1',
  email: 'reader@example.com',
  authId: 'auth-1',
  role: 'user',
  status: 'active',
};

describe('UserSchema', () => {
  it('accepts a stored user', () => {
    expect(UserSchema.parse(user)).toEqual(user);
  });

  it('rejects an invalid email address', () => {
    expect(UserSchema.safeParse({ ...user, email: 'reader' }).success).toBe(
      false
    );
  });

  it('rejects an unknown role or status', () => {
    expect(UserSchema.safeParse({ ...user, role: 'owner' }).success).toBe(
      false
    );
    expect(UserSchema.safeParse({ ...user, status: 'banned' }).success).toBe(
      false
    );
  });

  it('rejects a user without the sign-in id', () => {
    const { authId: _authId, ...rest } = user;

    expect(UserSchema.safeParse(rest).success).toBe(false);
  });
});
