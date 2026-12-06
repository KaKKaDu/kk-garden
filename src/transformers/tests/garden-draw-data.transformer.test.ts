import { describe, expect, it } from '@jest/globals';
import { GardenDrawDataDtoSchema } from '../../schemas/models/garden-draw-data-dto.schema.js';
import { gardenDrawDataTransformer } from '../garden-draw-data.transformer.js';
import { createGardenDrawData } from './fixtures.js';

describe('gardenDrawDataTransformer', () => {
  it('splits the garden into static and animated data', () => {
    const garden = createGardenDrawData();
    const dto = gardenDrawDataTransformer.toDto(garden);

    expect(dto.staticData).toEqual({
      tiles: garden.tile,
      stones: garden.stones,
    });
    expect(dto.animatedData.trees).toHaveLength(2);
    expect(dto.animatedData.bushes).toHaveLength(1);
  });

  it('stores each frame set once, by its key', () => {
    const dto = gardenDrawDataTransformer.toDto(createGardenDrawData());

    expect(Object.keys(dto.animatedData.spritesheetSets).sort()).toEqual([
      'regular-tree-sprite-set',
      'simple-bush-sprite-set',
    ]);
  });

  it('produces a DTO that passes the shared schema', () => {
    const dto = gardenDrawDataTransformer.toDto(createGardenDrawData());

    expect(GardenDrawDataDtoSchema.safeParse(dto).success).toBe(true);
  });

  it('survives a round trip', () => {
    const garden = createGardenDrawData();
    const restored = gardenDrawDataTransformer.fromDto(
      gardenDrawDataTransformer.toDto(garden)
    );

    expect(restored?.tile).toEqual(garden.tile);
    expect(restored?.stones).toEqual(garden.stones);
    expect(restored?.trees.map((tree) => tree.sprite.key)).toEqual([
      'regular-tree',
      'regular-tree',
    ]);
    expect(restored?.bushes[0]?.cell).toEqual({ row: 4, column: 4 });
  });

  it('drops sprites whose frame set is missing', () => {
    const dto = gardenDrawDataTransformer.toDto(createGardenDrawData());
    delete dto.animatedData.spritesheetSets['simple-bush-sprite-set'];

    const restored = gardenDrawDataTransformer.fromDto(dto);

    expect(restored?.bushes).toEqual([]);
    expect(restored?.trees).toHaveLength(2);
  });

  it('handles an empty garden', () => {
    const empty = { tile: [], stones: [], trees: [], bushes: [] };
    const dto = gardenDrawDataTransformer.toDto(empty);

    expect(dto.animatedData.spritesheetSets).toEqual({});
    expect(gardenDrawDataTransformer.fromDto(dto)).toEqual(empty);
  });
});
