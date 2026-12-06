import { describe, expect, it } from '@jest/globals';
import { StonesSpritesheetSet } from '../sets/stones-set.js';

const elements = Object.entries(StonesSpritesheetSet.toDto().map);

describe('StonesSpritesheetSet', () => {
  it('uses the stones-spritesheet', () => {
    expect(StonesSpritesheetSet.id).toBe('stones-set');
    expect(StonesSpritesheetSet.path).toBe('stones-spritesheet');
  });

  it('returns a known element by key', () => {
    expect(StonesSpritesheetSet.getElement('stone-1')?.id).toBe('stone-1');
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
      expect(keys).toContain(StonesSpritesheetSet.getRandomElement().id);
    }
  });
});
