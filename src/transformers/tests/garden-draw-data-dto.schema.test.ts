import { describe, expect, it } from '@jest/globals';
import { GardenDrawDataDtoSchema } from '../../schemas/models/garden-draw-data-dto.schema.js';
import { gardenDrawDataTransformer } from '../garden-draw-data.transformer.js';
import { createGardenDrawData } from './fixtures.js';

const createDto = () => gardenDrawDataTransformer.toDto(createGardenDrawData());

describe('GardenDrawDataDtoSchema', () => {
  it('accepts a full garden', () => {
    expect(GardenDrawDataDtoSchema.safeParse(createDto()).success).toBe(true);
  });

  it('rejects a garden without animated data', () => {
    const { animatedData: _animatedData, ...dto } = createDto();

    expect(GardenDrawDataDtoSchema.safeParse(dto).success).toBe(false);
  });

  it('rejects a tile without an id', () => {
    const dto = createDto();
    const { id: _id, ...tile } = dto.staticData.tiles[0]!;
    dto.staticData.tiles[0] = tile as never;

    expect(GardenDrawDataDtoSchema.safeParse(dto).success).toBe(false);
  });
});
