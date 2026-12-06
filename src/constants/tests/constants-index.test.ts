import { describe, expect, it } from '@jest/globals';
import * as constants from '../index.js';

describe('constants entry point', () => {
  it('loads every export', () => {
    const missing: string[] = Object.entries(constants)
      .filter(([, value]) => value === undefined)
      .map(([name]) => name);

    expect(missing).toEqual([]);
  });

  it('exports the four settings classes', () => {
    expect(typeof constants.GridConstants).toBe('function');
    expect(typeof constants.PathConstants).toBe('function');
    expect(typeof constants.ObjectConstants).toBe('function');
    expect(typeof constants.DecorationConstants).toBe('function');
  });
});
