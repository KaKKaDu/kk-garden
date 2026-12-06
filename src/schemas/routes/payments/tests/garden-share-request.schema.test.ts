import { describe, expect, it } from '@jest/globals';
import { GardenShareRequestSchema } from '../../../models/garden-share-request.schema.js';

const request = {
  _id: 'r1',
  requesterId: 'u2',
  ownerId: 'u1',
  createdAt: new Date(),
};

describe('GardenShareRequestSchema', () => {
  it('accepts a stored request', () => {
    expect(GardenShareRequestSchema.safeParse(request).success).toBe(true);
  });

  it('rejects a request without the person who asked', () => {
    const { requesterId: _requester, ...rest } = request;

    expect(GardenShareRequestSchema.safeParse(rest).success).toBe(false);
  });

  it('rejects a creation date of another type', () => {
    expect(
      GardenShareRequestSchema.safeParse({ ...request, createdAt: 0 }).success
    ).toBe(false);
  });
});
