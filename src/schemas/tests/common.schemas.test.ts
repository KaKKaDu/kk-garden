import { describe, expect, it } from '@jest/globals';
import { z } from 'zod';
import {
  addId,
  addMongoId,
  CellSchema,
  CoordinatesSchema,
  SizeMeasuresSchema,
} from '../models/common.schemas.js';

describe('common schemas', () => {
  it('accept coordinates, sizes and cells with numbers', () => {
    expect(CoordinatesSchema.parse({ x: 1, y: -2 })).toEqual({ x: 1, y: -2 });
    expect(SizeMeasuresSchema.parse({ width: 32, height: 16 })).toEqual({
      width: 32,
      height: 16,
    });
    expect(CellSchema.parse({ row: 0, column: 5 })).toEqual({
      row: 0,
      column: 5,
    });
  });

  it('reject missing or text values', () => {
    expect(CoordinatesSchema.safeParse({ x: 1 }).success).toBe(false);
    expect(CellSchema.safeParse({ row: '1', column: 2 }).success).toBe(false);
  });

  it('addId adds a text id by default', () => {
    const schema = z.object({ ...addId() });

    expect(schema.safeParse({ id: 'a1' }).success).toBe(true);
    expect(schema.safeParse({ id: 1 }).success).toBe(false);
  });

  it('addId adds a number id when asked', () => {
    const schema = z.object({ ...addId('number') });

    expect(schema.safeParse({ id: 1 }).success).toBe(true);
    expect(schema.safeParse({ id: '1' }).success).toBe(false);
  });

  it('addMongoId adds _id instead of id', () => {
    const textSchema = z.object({ ...addMongoId('string') });
    const numberSchema = z.object({ ...addMongoId('number') });

    expect(textSchema.safeParse({ _id: 'a1' }).success).toBe(true);
    expect(textSchema.safeParse({ id: 'a1' }).success).toBe(false);
    expect(numberSchema.safeParse({ _id: 7 }).success).toBe(true);
  });
});
