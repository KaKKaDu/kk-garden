import { describe, expect, it } from '@jest/globals';
import * as schemas from '../index.js';

describe('schemas entry point', () => {
  it('loads every export', () => {
    const missing: string[] = Object.entries(schemas)
      .filter(([, value]) => value === undefined)
      .map(([name]) => name);

    expect(missing).toEqual([]);
  });

  it('exports the common schemas and helpers', () => {
    expect(typeof schemas.addId).toBe('function');
    expect(typeof schemas.addMongoId).toBe('function');
    expect(schemas.CellSchema.safeParse({ row: 1, column: 1 }).success).toBe(
      true
    );
  });

  it('exports the id schemas', () => {
    expect(schemas.UserIdSchema.safeParse('u1').success).toBe(true);
    expect(schemas.GardenShareGrantIdSchema.safeParse('').success).toBe(false);
  });
});
