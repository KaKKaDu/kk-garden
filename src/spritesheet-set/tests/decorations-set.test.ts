import { describe, expect, it } from '@jest/globals';
import { DecorationsSpritesheetSet } from '../sets/decorations-set.js';

const elements = Object.entries(DecorationsSpritesheetSet.toDto().map);

describe('DecorationsSpritesheetSet', () => {
  it('uses the decorations-spritesheet', () => {
    expect(DecorationsSpritesheetSet.id).toBe('decorations-set');
    expect(DecorationsSpritesheetSet.path).toBe('decorations-spritesheet');
  });

  it('returns a known element by key', () => {
    expect(DecorationsSpritesheetSet.getElement('white-flower-1')?.id).toBe(
      'white-flower-1'
    );
  });

  it('gives every element a positive size and a position on the sheet', () => {
    elements.forEach(([, element]) => {
      expect(element.width).toBeGreaterThan(0);
      expect(element.height).toBeGreaterThan(0);
      expect(element.x).toBeGreaterThanOrEqual(0);
      expect(element.y).toBeGreaterThanOrEqual(0);
    });
  });

  it('gives every element a positive density, so each can be picked', () => {
    elements.forEach(([, element]) => {
      expect(element.density).toBeGreaterThan(0);
    });
  });

  it('picks a random element from its own elements', () => {
    const keys: string[] = elements.map(([key]) => key);

    for (let index = 0; index < 10; index++) {
      expect(keys).toContain(DecorationsSpritesheetSet.getRandomElement().id);
    }
  });
});
