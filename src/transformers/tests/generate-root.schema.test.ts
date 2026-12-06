import { describe, expect, it } from '@jest/globals';
import {
  GenerateRootQueryStringSchema,
  GenerateRootResponseSchema,
} from '../../schemas/routes/generate/generate-root.schema.js';
import { gardenDrawDataTransformer } from '../garden-draw-data.transformer.js';
import { createGardenDrawData } from './fixtures.js';

describe('generate route schemas', () => {
  it('uses 3 gardens when no count is given', () => {
    expect(GenerateRootQueryStringSchema.parse({})).toEqual({ count: 3 });
  });

  it('reads the count from the query text', () => {
    expect(
      GenerateRootQueryStringSchema.parse({ count: '5', pendingId: 'p1' })
    ).toEqual({
      count: 5,
      pendingId: 'p1',
    });
  });

  it('accepts counts from 1 to 10 only', () => {
    expect(
      GenerateRootQueryStringSchema.safeParse({ count: '1' }).success
    ).toBe(true);
    expect(
      GenerateRootQueryStringSchema.safeParse({ count: '10' }).success
    ).toBe(true);
    expect(
      GenerateRootQueryStringSchema.safeParse({ count: '0' }).success
    ).toBe(false);
    expect(
      GenerateRootQueryStringSchema.safeParse({ count: '11' }).success
    ).toBe(false);
  });

  it('rejects counts that are not whole numbers', () => {
    expect(
      GenerateRootQueryStringSchema.safeParse({ count: '2.5' }).success
    ).toBe(false);
    expect(
      GenerateRootQueryStringSchema.safeParse({ count: 'three' }).success
    ).toBe(false);
  });

  it('accepts a response with gardens and their ids', () => {
    const response = {
      constants: {
        gridConstants: { size: 16, columns: 40, rows: 40 },
        largeGridConstants: { size: 32, columns: 20, rows: 20 },
      },
      generations: [
        {
          ...gardenDrawDataTransformer.toDto(createGardenDrawData()),
          visualisationId: 'v1',
        },
      ],
      pendingId: 'p1',
    };

    expect(GenerateRootResponseSchema.safeParse(response).success).toBe(true);
  });

  it('rejects a garden without its id', () => {
    const response = {
      constants: {
        gridConstants: { size: 16, columns: 40, rows: 40 },
        largeGridConstants: { size: 32, columns: 20, rows: 20 },
      },
      generations: [gardenDrawDataTransformer.toDto(createGardenDrawData())],
    };

    expect(GenerateRootResponseSchema.safeParse(response).success).toBe(false);
  });
});
