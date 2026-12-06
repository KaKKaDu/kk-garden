import { describe, expect, it } from '@jest/globals';
import { UserRoleSchema } from '../../../models/user-role.schema.js';

describe('UserRoleSchema', () => {
  it('accepts the admin and user roles', () => {
    expect(UserRoleSchema.parse('admin')).toBe('admin');
    expect(UserRoleSchema.parse('user')).toBe('user');
  });

  it('rejects other roles and other spellings', () => {
    expect(UserRoleSchema.safeParse('owner').success).toBe(false);
    expect(UserRoleSchema.safeParse('Admin').success).toBe(false);
  });
});
