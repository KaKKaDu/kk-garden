import { describe, expect, it } from '@jest/globals';
import {
  GridDrawerElementSchema,
  GridDrawerElementWithIdSchema,
} from '../../schemas/models/grid-drawer-element.schema.js';
import { createTile } from './fixtures.js';

describe('GridDrawerElementSchema', () => {
  it('accepts a tile', () => {
    const { id: _id, ...tile } = createTile('t', 0, 0);

    expect(GridDrawerElementSchema.safeParse(tile).success).toBe(true);
  });

  it('accepts optional inner coordinates and sizes', () => {
    const tile = {
      ...createTile('t', 0, 0),
      innerCoordinates: { x: 2, y: 3 },
      sizes: { width: 8, height: 8 },
    };

    expect(GridDrawerElementSchema.safeParse(tile).success).toBe(true);
  });

  it('rejects an unknown spritesheet', () => {
    expect(
      GridDrawerElementSchema.safeParse({
        ...createTile('t', 0, 0),
        spritesheetPath: 'x',
      }).success
    ).toBe(false);
  });

  it('requires a text id in the id version', () => {
    const { id: _id, ...tile } = createTile('t', 0, 0);

    expect(GridDrawerElementWithIdSchema.safeParse(tile).success).toBe(false);
    expect(
      GridDrawerElementWithIdSchema.safeParse({ ...tile, id: 't' }).success
    ).toBe(true);
  });
});
