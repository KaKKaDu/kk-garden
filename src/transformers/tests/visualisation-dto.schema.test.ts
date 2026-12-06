import { describe, expect, it } from '@jest/globals';
import { VisualisationDtoSchema } from '../../schemas/models/visualisation-dto.schema.js';
import { gardenDrawDataTransformer } from '../garden-draw-data.transformer.js';
import { createGardenDrawData } from './fixtures.js';

const createDto = () => ({
  _id: '65f000000000000000000001',
  data: gardenDrawDataTransformer.toDto(createGardenDrawData()),
  createdAt: '2026-12-06T10:00:00.000Z',
});

describe('VisualisationDtoSchema', () => {
  it('accepts a stored garden with a text date', () => {
    expect(VisualisationDtoSchema.safeParse(createDto()).success).toBe(true);
  });

  it('accepts a Date object as the creation date', () => {
    expect(
      VisualisationDtoSchema.safeParse({
        ...createDto(),
        createdAt: new Date(),
      }).success
    ).toBe(true);
  });

  it('requires the Mongo _id', () => {
    const { _id, ...dto } = createDto();

    expect(VisualisationDtoSchema.safeParse({ ...dto, id: _id }).success).toBe(
      false
    );
  });
});
