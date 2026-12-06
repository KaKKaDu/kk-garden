import { describe, expect, it } from '@jest/globals';
import { AnimatedSprite } from '../animated-sprite/animated-sprite.js';
import { SpritesheetSet } from '../spritesheet-set.js';

const frames = new SpritesheetSet({
  spritesheetKey: 'bush-sprite-set',
  spritesheetPath: 'animation-spritesheet',
  spritesheetMap: {
    'frame-1': { x: 0, y: 0, width: 32, height: 32 },
    'frame-2': { x: 0, y: 32, width: 32, height: 32 },
  },
});
const sprite = new AnimatedSprite('bush', frames, 2, ['frame-1', 'frame-2']);

describe('AnimatedSprite', () => {
  it('keeps its key, speed, frames and animation', () => {
    expect(sprite.key).toBe('bush');
    expect(sprite.fps).toBe(2);
    expect(sprite.frames).toBe(frames);
    expect(sprite.animation).toEqual(['frame-1', 'frame-2']);
  });

  it('refers to its frames by the set key in the DTO', () => {
    expect(sprite.toDto()).toEqual({
      key: 'bush',
      fps: 2,
      framesReference: 'bush-sprite-set',
      animation: ['frame-1', 'frame-2'],
    });
  });

  it('is rebuilt from its DTO and the frame sets', () => {
    const restored = AnimatedSprite.fromDto(sprite.toDto(), {
      'bush-sprite-set': frames.toDto(),
    });

    expect(restored?.toDto()).toEqual(sprite.toDto());
    expect(restored?.frames.getElement('frame-2')?.y).toBe(32);
  });

  it('returns null when the frame set is missing', () => {
    expect(AnimatedSprite.fromDto(sprite.toDto(), {})).toBeNull();
  });

  it('returns null when the frame set is invalid', () => {
    const brokenSet = { ...frames.toDto(), key: 'bush' };

    expect(
      AnimatedSprite.fromDto(sprite.toDto(), { 'bush-sprite-set': brokenSet })
    ).toBeNull();
  });
});
