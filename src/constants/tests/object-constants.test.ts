import { describe, expect, it } from '@jest/globals';
import { ObjectConstants } from '../object-constants.js';

describe('ObjectConstants', () => {
  const constants: ObjectConstants = new ObjectConstants(
    { density: 0.3, grouping: 0.6, diversity: 1 },
    { minAmount: 5, maxAmount: 12 }
  );

  it('exposes the weights', () => {
    expect(constants.objectDensity).toBe(0.3);
    expect(constants.objectGrouping).toBe(0.6);
    expect(constants.objectDiversity).toBe(1);
  });

  it('exposes the object count limits', () => {
    expect(constants.minObjectsCount).toBe(5);
    expect(constants.maxObjectsCount).toBe(12);
  });

  it('does not share settings between instances', () => {
    const other: ObjectConstants = new ObjectConstants(
      { density: 1, grouping: 0, diversity: 0 },
      { minAmount: 0, maxAmount: 1 }
    );

    expect(constants.objectDensity).toBe(0.3);
    expect(other.objectDensity).toBe(1);
  });
});
