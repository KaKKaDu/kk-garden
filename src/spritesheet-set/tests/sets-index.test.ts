import { describe, expect, it } from '@jest/globals';
import * as sets from '../index.js';

describe('sets entry point', () => {
  it('loads every export', () => {
    const missing: string[] = Object.entries(sets)
      .filter(([, value]) => value === undefined)
      .map(([name]) => name);

    expect(missing).toEqual([]);
  });

  it('exports the four spritesheet sets and the two animation sets', () => {
    expect(sets.TilesSpritesheetSet.id).toBe('tiles-set');
    expect(sets.StonesSpritesheetSet.id).toBe('stones-set');
    expect(sets.DecorationsSpritesheetSet.id).toBe('decorations-set');
    expect(sets.TreesAnimatedSpriteSet.getSprite('regular-tree')).toBeDefined();
    expect(sets.BushesAnimatedSpriteSet.getSprite('simple-bush')).toBeDefined();
  });
});
