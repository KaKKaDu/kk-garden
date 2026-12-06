import { describe, expect, it } from '@jest/globals';
import {
  AssetsMap,
  assetsMapKeys,
  getSpritesheetAsset,
  isSpritesheetAssetKey,
} from '../../assets/assets-map.js';

describe('assets map', () => {
  it('has a file for every asset key', () => {
    expect(Object.keys(AssetsMap).sort()).toEqual([...assetsMapKeys].sort());
  });

  it('points every key to a png file', () => {
    Object.values(AssetsMap).forEach((path: string) => {
      expect(path).toMatch(/^\.\/spritesheets\/.+\.png$/);
    });
  });

  it('recognises the known spritesheet keys', () => {
    expect(isSpritesheetAssetKey('tiles-spritesheet')).toBe(true);
    expect(isSpritesheetAssetKey('animation-spritesheet')).toBe(true);
  });

  it('rejects unknown keys and keys without the suffix', () => {
    expect(isSpritesheetAssetKey('trees-spritesheet')).toBe(false);
    expect(isSpritesheetAssetKey('tiles')).toBe(false);
    expect(isSpritesheetAssetKey('')).toBe(false);
  });

  it('resolves each key to the URL of its own file', () => {
    assetsMapKeys.forEach((key) => {
      const fileName: string = AssetsMap[key].replace('./spritesheets/', '');

      expect(getSpritesheetAsset(key)).toMatch(
        new RegExp(`/spritesheets/${fileName}$`)
      );
    });
  });
});
