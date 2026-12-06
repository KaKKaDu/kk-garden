import { describe, expect, it } from '@jest/globals';
import { SpritesheetSetsObjectSchema } from '../../schemas/models/spritesheet-sets-object.schema.js';

const set = {
  key: 'stones-set',
  path: 'stones-spritesheet',
  map: { 'stone-1': { x: 0, y: 0, width: 32, height: 32 } },
};

describe('SpritesheetSetsObjectSchema', () => {
  it('accepts sets keyed by name', () => {
    expect(SpritesheetSetsObjectSchema.parse({ 'stones-set': set })).toEqual({
      'stones-set': set,
    });
  });

  it('accepts an empty object', () => {
    expect(SpritesheetSetsObjectSchema.safeParse({}).success).toBe(true);
  });

  it('rejects a broken set', () => {
    expect(
      SpritesheetSetsObjectSchema.safeParse({
        'stones-set': { ...set, path: 'x' },
      }).success
    ).toBe(false);
  });
});
