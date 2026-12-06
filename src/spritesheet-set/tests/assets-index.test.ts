import { describe, expect, it } from '@jest/globals';
import * as assets from '../../assets/index.js';

describe('assets entry point', () => {
  it('loads every export', () => {
    expect(Object.values(assets).every((value) => value !== undefined)).toBe(
      true
    );
  });

  it('exports the map, the keys and the helpers', () => {
    expect(assets.assetsMapKeys).toHaveLength(4);
    expect(typeof assets.getSpritesheetAsset).toBe('function');
    expect(typeof assets.isSpritesheetAssetKey).toBe('function');
  });
});
