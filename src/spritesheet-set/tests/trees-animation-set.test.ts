import { describe, expect, it } from '@jest/globals';
import { TreesAnimatedSpriteSet } from '../animation-sets/trees-set/trees-animation-set.js';

describe('TreesAnimatedSpriteSet', () => {
  it('contains the regular-tree sprite', () => {
    expect(TreesAnimatedSpriteSet.getSprite('regular-tree')?.sprite.key).toBe(
      'regular-tree'
    );
  });

  it('gives the regular-tree sprite a positive density', () => {
    expect(
      TreesAnimatedSpriteSet.getSprite('regular-tree')?.density
    ).toBeGreaterThan(0);
  });

  it('picks the regular-tree sprite at random', () => {
    expect(TreesAnimatedSpriteSet.getRandomSprite().id).toBe('regular-tree');
  });
});
