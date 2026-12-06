import { describe, expect, it } from '@jest/globals';
import { SpriteDataDtoSchema } from '../../schemas/models/sprite-data-dto.schema.js';
import { spriteDataTransformer } from '../sprite-data.transformer.js';
import { createBush, createTree } from './fixtures.js';

describe('SpriteDataDtoSchema', () => {
  it('accepts a sprite with an offset', () => {
    expect(
      SpriteDataDtoSchema.safeParse(
        spriteDataTransformer.toDto(createTree(1, 1))
      ).success
    ).toBe(true);
  });

  it('accepts a sprite without an offset', () => {
    expect(
      SpriteDataDtoSchema.safeParse(
        spriteDataTransformer.toDto(createBush(1, 1))
      ).success
    ).toBe(true);
  });

  it('rejects a sprite without a cell', () => {
    const { cell: _cell, ...dto } = spriteDataTransformer.toDto(
      createBush(1, 1)
    );

    expect(SpriteDataDtoSchema.safeParse(dto).success).toBe(false);
  });
});
