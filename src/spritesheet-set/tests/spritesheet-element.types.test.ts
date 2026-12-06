import { describe, expect, it } from '@jest/globals';
import { isSpritesheetSetKey } from '../../types/spritesheet-element.types.js';

describe('isSpritesheetSetKey', () => {
  it('accepts keys ending with -set', () => {
    expect(isSpritesheetSetKey('tiles-set')).toBe(true);
    expect(isSpritesheetSetKey('regular-tree-sprite-set')).toBe(true);
  });

  it('rejects other keys', () => {
    expect(isSpritesheetSetKey('tiles')).toBe(false);
    expect(isSpritesheetSetKey('set-tiles')).toBe(false);
    expect(isSpritesheetSetKey('')).toBe(false);
  });
});
