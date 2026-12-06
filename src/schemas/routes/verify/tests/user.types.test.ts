import { describe, expect, it } from '@jest/globals';
import { userRoles, userStatuses } from '../../../../types/user.types.js';

describe('user lists', () => {
  it('lists the two roles', () => {
    expect(userRoles).toEqual(['admin', 'user']);
  });

  it('lists the four statuses, active first', () => {
    expect(userStatuses).toEqual([
      'active',
      'suspended',
      'inactive',
      'deleted',
    ]);
  });
});
