import { describe, expect, it } from '@jest/globals';
import { BushesAnimatedSpriteSet } from '../animation-sets/bushes-set/bushes-animation-set.js';

describe('BushesAnimatedSpriteSet', () => {
  it('contains the simple-bush sprite', () => {
    expect(BushesAnimatedSpriteSet.getSprite('simple-bush')?.sprite.key).toBe(
      'simple-bush'
    );
  });

  it('gives the simple-bush sprite a positive density', () => {
    expect(
      BushesAnimatedSpriteSet.getSprite('simple-bush')?.density
    ).toBeGreaterThan(0);
  });

  it('picks the simple-bush sprite at random', () => {
    expect(BushesAnimatedSpriteSet.getRandomSprite().id).toBe('simple-bush');
  });
});
