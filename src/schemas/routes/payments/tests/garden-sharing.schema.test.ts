import { describe, expect, it } from '@jest/globals';
import {
  CreateGardenShareRequestSchema,
  GardenShareGrantIdParamsSchema,
  GardenShareListQuerySchema,
  GardenShareListResponseSchema,
  GardenShareLookupResponseSchema,
} from '../../sharing/garden-sharing.schema.js';

describe('garden sharing route schemas', () => {
  it('accepts a lookup code and writes it in capitals', () => {
    expect(
      CreateGardenShareRequestSchema.parse({ lookupCode: 'abcdefghjkmnpqrs' })
    ).toEqual({
      lookupCode: 'ABCDEFGHJKMNPQRS',
    });
  });

  it('needs a direction for the lists and uses the default page', () => {
    expect(GardenShareListQuerySchema.parse({ direction: 'incoming' })).toEqual(
      {
        direction: 'incoming',
        page: 1,
        pageSize: 50,
      }
    );
    expect(GardenShareListQuerySchema.safeParse({}).success).toBe(false);
    expect(
      GardenShareListQuerySchema.safeParse({ direction: 'both' }).success
    ).toBe(false);
  });

  it('accepts a lookup answer with the three relationship flags', () => {
    expect(
      GardenShareLookupResponseSchema.safeParse({
        displayName: 'Kira',
        avatar: null,
        targetHasAccessToRequesterGarden: false,
        requesterHasAccessToTargetGarden: true,
        requesterHasPendingRequestToTarget: false,
      }).success
    ).toBe(true);
  });

  it('accepts a list page and rejects an entry without an id', () => {
    const entry = {
      id: 'g1',
      displayName: 'Kira',
      avatar: null,
      createdAt: new Date(),
    };

    expect(
      GardenShareListResponseSchema.safeParse({
        items: [entry],
        page: 1,
        pageSize: 50,
        hasNextPage: true,
      }).success
    ).toBe(true);
    expect(
      GardenShareListResponseSchema.safeParse({
        items: [{ ...entry, id: '' }],
        page: 1,
        pageSize: 50,
        hasNextPage: true,
      }).success
    ).toBe(false);
  });

  it('rejects an empty grant id', () => {
    expect(
      GardenShareGrantIdParamsSchema.safeParse({ grantId: '' }).success
    ).toBe(false);
  });
});
