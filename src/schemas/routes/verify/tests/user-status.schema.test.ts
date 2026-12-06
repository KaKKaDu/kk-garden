import { describe, expect, it } from '@jest/globals';
import { UserStatusSchema } from '../../../models/user-status.schema.js';

describe('UserStatusSchema', () => {
  it('accepts the four statuses', () => {
    ['active', 'suspended', 'inactive', 'deleted'].forEach((status: string) => {
      expect(UserStatusSchema.safeParse(status).success).toBe(true);
    });
  });

  it('rejects an unknown status', () => {
    expect(UserStatusSchema.safeParse('banned').success).toBe(false);
  });
});
