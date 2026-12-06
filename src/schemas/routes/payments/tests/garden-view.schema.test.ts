import { describe, expect, it } from '@jest/globals';
import {
  GardenViewParamsSchema,
  GardenViewResponseSchema,
} from '../../garden/garden-view.schema.js';

const response = {
  constants: {
    gridConstants: { size: 16, columns: 40, rows: 40 },
    largeGridConstants: { size: 32, columns: 20, rows: 20 },
  },
  garden: {
    _id: 'v1',
    createdAt: '2026-12-06T10:00:00.000Z',
    data: {
      staticData: { tiles: [], stones: [] },
      animatedData: { spritesheetSets: {}, trees: [], bushes: [] },
    },
  },
  profile: {
    displayName: 'Kira',
    accent: { effectiveHex: '#7dbe5e' },
    avatar: null,
  },
};

describe('garden view route schemas', () => {
  it('accepts a grant id', () => {
    expect(GardenViewParamsSchema.parse({ grantId: 'g1' })).toEqual({
      grantId: 'g1',
    });
  });

  it('rejects an empty grant id', () => {
    expect(GardenViewParamsSchema.safeParse({ grantId: '' }).success).toBe(
      false
    );
  });

  it('accepts the garden with its settings and its owner', () => {
    expect(GardenViewResponseSchema.safeParse(response).success).toBe(true);
  });

  it('rejects an answer without the owner', () => {
    const { profile: _profile, ...rest } = response;

    expect(GardenViewResponseSchema.safeParse(rest).success).toBe(false);
  });
});
