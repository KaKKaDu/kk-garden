import { describe, expect, it } from '@jest/globals';
import { directions } from '../../types/common.types.js';
import { pathTilesDirections, TilesSpritesheetSet } from '../sets/tiles-set.js';

const tileKeys: string[] = Object.keys(TilesSpritesheetSet.toDto().map);
const pathKeys: string[] = tileKeys.filter((key: string) =>
  key.startsWith('path-')
);

describe('TilesSpritesheetSet', () => {
  it('uses the tiles spritesheet', () => {
    expect(TilesSpritesheetSet.id).toBe('tiles-set');
    expect(TilesSpritesheetSet.path).toBe('tiles-spritesheet');
  });

  it('has the full grass tile', () => {
    expect(TilesSpritesheetSet.getElement('grass-full-tile')).toMatchObject({
      x: 0,
      y: 0,
    });
  });

  it('makes every tile 32 by 32 pixels', () => {
    tileKeys.forEach((key: string) => {
      expect(
        TilesSpritesheetSet.getElement(key as 'grass-full-tile')
      ).toMatchObject({
        width: 32,
        height: 32,
      });
    });
  });

  it('places no two tiles at the same spot', () => {
    const spots = new Set(
      Object.values(TilesSpritesheetSet.toDto().map).map(
        ({ x, y }) => `${x}:${y}`
      )
    );

    expect(spots.size).toBe(tileKeys.length);
  });

  it('lists path tiles for each of the four directions', () => {
    expect(Object.keys(pathTilesDirections).sort()).toEqual(
      [...directions].sort()
    );
  });

  it('lists only path tiles that exist', () => {
    Object.values(pathTilesDirections)
      .flat()
      .forEach((key: string) => {
        expect(pathKeys).toContain(key);
      });
  });

  it('connects every path tile in at least one direction', () => {
    const connected = new Set<string>(
      Object.values(pathTilesDirections).flat()
    );

    pathKeys.forEach((key: string) => {
      expect(connected.has(key)).toBe(true);
    });
  });
});
