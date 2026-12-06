import { describe, expect, it } from '@jest/globals';
import { SpritesheetSet } from '../spritesheet-set.js';

const createSet = (): SpritesheetSet<'stone-1' | 'stone-2'> =>
  new SpritesheetSet({
    spritesheetKey: 'stones-set',
    spritesheetPath: 'stones-spritesheet',
    spritesheetMap: {
      'stone-1': { x: 0, y: 0, width: 32, height: 32, density: 10 },
      'stone-2': { x: 32, y: 0, width: 24, height: 24, density: 0 },
    },
  });

describe('SpritesheetSet', () => {
  it('exposes its key and spritesheet', () => {
    const set = createSet();

    expect(set.id).toBe('stones-set');
    expect(set.path).toBe('stones-spritesheet');
  });

  it('returns an element with its key as the id', () => {
    expect(createSet().getElement('stone-2')).toEqual({
      x: 32,
      y: 0,
      width: 24,
      height: 24,
      density: 0,
      id: 'stone-2',
    });
  });

  it('returns undefined for an unknown element', () => {
    expect(createSet().getElement('stone-3' as 'stone-1')).toBeUndefined();
  });

  it('picks a random element only among positive densities', () => {
    expect(createSet().getRandomElement().id).toBe('stone-1');
  });

  it('survives a round trip through its DTO', () => {
    const dto = createSet().toDto();
    const restored = SpritesheetSet.fromDto(dto);

    expect(dto.key).toBe('stones-set');
    expect(Object.keys(dto.map)).toEqual(['stone-1', 'stone-2']);
    expect(restored?.toDto()).toEqual(dto);
  });

  it('rejects a DTO whose key does not end with -set', () => {
    const dto = { ...createSet().toDto(), key: 'stones' };

    expect(SpritesheetSet.fromDto(dto)).toBeNull();
  });
});
