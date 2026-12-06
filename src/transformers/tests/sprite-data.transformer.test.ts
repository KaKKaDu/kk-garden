import { describe, expect, it } from '@jest/globals';
import { spriteDataTransformer } from '../sprite-data.transformer.js';
import { createTree } from './fixtures.js';

describe('spriteDataTransformer', () => {
  it('turns the sprite into its DTO and keeps the cell and offset', () => {
    const tree = createTree(2, 3);

    expect(spriteDataTransformer.toDto(tree)).toEqual({
      sprite: tree.sprite.toDto(),
      cell: { row: 2, column: 3 },
      coordinates: { x: 4, y: -8 },
    });
  });

  it('restores the sprite from its DTO and the frame sets', () => {
    const tree = createTree(2, 3);
    const sets = { [tree.sprite.frames.id]: tree.sprite.frames.toDto() };
    const restored = spriteDataTransformer.fromDto(
      spriteDataTransformer.toDto(tree),
      { sets }
    );

    expect(restored?.cell).toEqual({ row: 2, column: 3 });
    expect(restored?.sprite.toDto()).toEqual(tree.sprite.toDto());
  });

  it('returns null without the frame sets', () => {
    const dto = spriteDataTransformer.toDto(createTree(0, 0));

    expect(spriteDataTransformer.fromDto(dto)).toBeNull();
  });

  it('returns null when the frame set of the sprite is missing', () => {
    const dto = spriteDataTransformer.toDto(createTree(0, 0));

    expect(spriteDataTransformer.fromDto(dto, { sets: {} })).toBeNull();
  });
});
