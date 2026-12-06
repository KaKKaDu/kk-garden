import { describe, expect, it } from '@jest/globals';
import { SpritesheetElementSchema } from '../../schemas/models/spritesheet-element.schema.js';

describe('SpritesheetElementSchema', () => {
  it('accepts a position and a size', () => {
    expect(
      SpritesheetElementSchema.parse({ x: 0, y: 32, width: 32, height: 32 })
    ).toEqual({
      x: 0,
      y: 32,
      width: 32,
      height: 32,
    });
  });

  it('accepts an optional density', () => {
    expect(
      SpritesheetElementSchema.safeParse({
        x: 0,
        y: 0,
        width: 6,
        height: 4,
        density: 10,
      }).success
    ).toBe(true);
  });

  it('rejects an element without a size', () => {
    expect(SpritesheetElementSchema.safeParse({ x: 0, y: 0 }).success).toBe(
      false
    );
  });

  it('rejects an element without a position', () => {
    expect(
      SpritesheetElementSchema.safeParse({ width: 32, height: 32 }).success
    ).toBe(false);
  });
});
