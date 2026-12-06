import { describe, expect, it } from '@jest/globals';
import {
  AssignCancelRequestSchema,
  AssignCancelResponseSchema,
} from '../../assign/assign-cancel.schema.js';

describe('assign cancel schemas', () => {
  it('accepts a pending id', () => {
    expect(AssignCancelRequestSchema.parse({ pendingId: 'p1' })).toEqual({
      pendingId: 'p1',
    });
  });

  it('rejects a request without a pending id', () => {
    expect(AssignCancelRequestSchema.safeParse({}).success).toBe(false);
  });

  it('accepts a yes or no answer', () => {
    expect(
      AssignCancelResponseSchema.safeParse({ success: false }).success
    ).toBe(true);
    expect(AssignCancelResponseSchema.safeParse({}).success).toBe(false);
  });
});
