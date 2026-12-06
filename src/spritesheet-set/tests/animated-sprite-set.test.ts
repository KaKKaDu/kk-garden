import { describe, expect, it } from '@jest/globals';
import { AnimatedSprite } from '../animated-sprite/animated-sprite.js';
import { AnimatedSpriteSet } from '../animated-sprite/animated-sprite-set.js';
import { SpritesheetSet } from '../spritesheet-set.js';

const frames = new SpritesheetSet({
  spritesheetKey: 'tree-sprite-set',
  spritesheetPath: 'animation-spritesheet',
  spritesheetMap: { 'frame-1': { x: 0, y: 0, width: 68, height: 68 } },
});
const oak = new AnimatedSprite('oak', frames, 2, ['frame-1']);
const pine = new AnimatedSprite('pine', frames, 4, ['frame-1']);
const set = new AnimatedSpriteSet({
  animatedSpriteMap: {
    oak: { sprite: oak, density: 10 },
    pine: { sprite: pine, density: 0 },
  },
});

describe('AnimatedSpriteSet', () => {
  it('returns a sprite with its density', () => {
    expect(set.getSprite('oak')).toEqual({ sprite: oak, density: 10 });
  });

  it('returns undefined for an unknown sprite', () => {
    expect(set.getSprite('birch' as 'oak')).toBeUndefined();
  });

  it('picks a random sprite only among positive densities', () => {
    for (let index = 0; index < 10; index++) {
      expect(set.getRandomSprite()).toEqual({
        sprite: oak,
        density: 10,
        id: 'oak',
      });
    }
  });
});
