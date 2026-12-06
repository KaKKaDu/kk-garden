import { describe, expect, it } from '@jest/globals';
import { GridConstantsDtoSchema } from '../../schemas/models/grid-constants-dto.schema.js';

describe('GridConstantsDtoSchema', () => {
  it('accepts a size, columns and rows', () => {
    expect(
      GridConstantsDtoSchema.parse({ size: 16, columns: 40, rows: 40 })
    ).toEqual({
      size: 16,
      columns: 40,
      rows: 40,
    });
  });

  it('rejects a missing field', () => {
    expect(
      GridConstantsDtoSchema.safeParse({ size: 16, columns: 40 }).success
    ).toBe(false);
  });

  it('rejects numbers given as text', () => {
    expect(
      GridConstantsDtoSchema.safeParse({ size: '16', columns: 40, rows: 40 })
        .success
    ).toBe(false);
  });
});
