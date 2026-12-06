import { describe, expect, it } from '@jest/globals';
import { GardenGridConstantsDtoSchema } from '../../schemas/models/garden-grid-constants-dto.schema.js';
import { GridConstants } from '../grid-constants.js';

describe('GardenGridConstantsDtoSchema', () => {
  it('accepts the small and the large grid', () => {
    const dto = {
      gridConstants: new GridConstants(16, 40, 40).toDto(),
      largeGridConstants: new GridConstants(32, 20, 20).toDto(),
    };

    expect(GardenGridConstantsDtoSchema.parse(dto)).toEqual(dto);
  });

  it('rejects a missing large grid', () => {
    expect(
      GardenGridConstantsDtoSchema.safeParse({
        gridConstants: { size: 16, columns: 4, rows: 4 },
      }).success
    ).toBe(false);
  });

  it('rejects a broken grid', () => {
    expect(
      GardenGridConstantsDtoSchema.safeParse({
        gridConstants: { size: 16 },
        largeGridConstants: { size: 32, columns: 2, rows: 2 },
      }).success
    ).toBe(false);
  });
});
