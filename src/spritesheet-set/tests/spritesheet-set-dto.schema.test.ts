import { describe, expect, it } from '@jest/globals';
import { SpritesheetSetDtoSchema } from '../../schemas/models/spritesheet-set-dto.schema.js';

const validDto = {
  key: 'stones-set',
  path: 'stones-spritesheet',
  map: { 'stone-1': { x: 0, y: 0, width: 32, height: 32, density: 10 } },
};

describe('SpritesheetSetDtoSchema', () => {
  it('accepts a set with its elements', () => {
    expect(SpritesheetSetDtoSchema.parse(validDto)).toEqual(validDto);
  });

  it('accepts a set without elements', () => {
    expect(
      SpritesheetSetDtoSchema.safeParse({ ...validDto, map: {} }).success
    ).toBe(true);
  });

  it('rejects an unknown spritesheet', () => {
    expect(
      SpritesheetSetDtoSchema.safeParse({ ...validDto, path: 'other' }).success
    ).toBe(false);
  });

  it('rejects a broken element', () => {
    expect(
      SpritesheetSetDtoSchema.safeParse({
        ...validDto,
        map: { 'stone-1': { x: 0 } },
      }).success
    ).toBe(false);
  });
});
