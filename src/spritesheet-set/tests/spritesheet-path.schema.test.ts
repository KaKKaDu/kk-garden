import { describe, expect, it } from '@jest/globals';
import { assetsMapKeys } from '../../assets/assets-map.js';
import { SpritesheetPathSchema } from '../../schemas/models/spritesheet-path.schema.js';

describe('SpritesheetPathSchema', () => {
  it('accepts every asset key', () => {
    assetsMapKeys.forEach((key) => {
      expect(SpritesheetPathSchema.parse(key)).toBe(key);
    });
  });

  it('rejects an unknown key', () => {
    expect(SpritesheetPathSchema.safeParse('trees-spritesheet').success).toBe(
      false
    );
  });

  it('rejects the file path instead of the key', () => {
    expect(
      SpritesheetPathSchema.safeParse('./spritesheets/tiles_spritesheet.png')
        .success
    ).toBe(false);
  });
});
