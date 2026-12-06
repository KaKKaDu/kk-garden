import { describe, expect, it } from '@jest/globals';
import { GardenShareGrantSchema } from '../../../models/garden-share-grant.schema.js';

const grant = {
  _id: 'g1',
  viewerId: 'u2',
  ownerId: 'u1',
  grantedAt: '2026-12-06T10:00:00.000Z',
};

describe('GardenShareGrantSchema', () => {
  it('accepts a stored grant', () => {
    expect(GardenShareGrantSchema.parse(grant)).toEqual(grant);
  });

  it('accepts a Date object as the grant date', () => {
    expect(
      GardenShareGrantSchema.safeParse({ ...grant, grantedAt: new Date() })
        .success
    ).toBe(true);
  });

  it('rejects a grant without a viewer or an owner', () => {
    const { viewerId: _viewer, ...noViewer } = grant;
    const { ownerId: _owner, ...noOwner } = grant;

    expect(GardenShareGrantSchema.safeParse(noViewer).success).toBe(false);
    expect(GardenShareGrantSchema.safeParse(noOwner).success).toBe(false);
  });
});
