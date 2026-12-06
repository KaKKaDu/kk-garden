import { describe, expect, it } from '@jest/globals';
import { regularTreeSprite } from '../animation-sets/trees-set/regular-tree/regular-tree-sprite.js';

describe('regularTreeSprite', () => {
  it('uses the regular-tree-sprite-set frames on the animation spritesheet', () => {
    expect(regularTreeSprite.frames.id).toBe('regular-tree-sprite-set');
    expect(regularTreeSprite.frames.path).toBe('animation-spritesheet');
  });

  it('animates at a positive speed', () => {
    expect(regularTreeSprite.fps).toBeGreaterThan(0);
  });

  it('has a frame in the set for every animation step', () => {
    regularTreeSprite.animation.forEach((frameKey) => {
      expect(regularTreeSprite.frames.getElement(frameKey)).toBeDefined();
    });
  });

  it('has frames of 68 by 68 pixels', () => {
    regularTreeSprite.animation.forEach((frameKey) => {
      const frame = regularTreeSprite.frames.getElement(frameKey);

      expect(frame?.width).toBe(68);
      expect(frame?.height).toBe(68);
    });
  });
});
