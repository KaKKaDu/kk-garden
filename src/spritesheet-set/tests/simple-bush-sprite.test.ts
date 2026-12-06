import { describe, expect, it } from '@jest/globals';
import { simpleBushSprite } from '../animation-sets/bushes-set/simple-bush/simple-bush-sprite.js';

describe('simpleBushSprite', () => {
  it('uses the simple-bush-sprite-set frames on the animation spritesheet', () => {
    expect(simpleBushSprite.frames.id).toBe('simple-bush-sprite-set');
    expect(simpleBushSprite.frames.path).toBe('animation-spritesheet');
  });

  it('animates at a positive speed', () => {
    expect(simpleBushSprite.fps).toBeGreaterThan(0);
  });

  it('has a frame in the set for every animation step', () => {
    simpleBushSprite.animation.forEach((frameKey) => {
      expect(simpleBushSprite.frames.getElement(frameKey)).toBeDefined();
    });
  });

  it('has frames of 32 by 32 pixels', () => {
    simpleBushSprite.animation.forEach((frameKey) => {
      const frame = simpleBushSprite.frames.getElement(frameKey);

      expect(frame?.width).toBe(32);
      expect(frame?.height).toBe(32);
    });
  });
});
