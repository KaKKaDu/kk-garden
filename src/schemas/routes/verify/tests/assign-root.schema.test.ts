import { describe, expect, it } from '@jest/globals';
import {
  AssignRootRequestSchema,
  AssignRootResponseSchema,
} from '../../assign/assign-root.schema.js';

describe('assign route schemas', () => {
  it('accepts a garden id with an optional pending id', () => {
    expect(
      AssignRootRequestSchema.safeParse({ visualisationId: 'v1' }).success
    ).toBe(true);
    expect(
      AssignRootRequestSchema.safeParse({
        visualisationId: 'v1',
        pendingId: 'p1',
      }).success
    ).toBe(true);
  });

  it('rejects a request without a garden id', () => {
    expect(AssignRootRequestSchema.safeParse({ pendingId: 'p1' }).success).toBe(
      false
    );
  });

  it('rejects extra fields, such as another user id', () => {
    expect(
      AssignRootRequestSchema.safeParse({ visualisationId: 'v1', userId: 'u2' })
        .success
    ).toBe(false);
  });

  it('accepts a yes or no answer', () => {
    expect(AssignRootResponseSchema.safeParse({ success: true }).success).toBe(
      true
    );
    expect(AssignRootResponseSchema.safeParse({ success: 'yes' }).success).toBe(
      false
    );
  });
});
