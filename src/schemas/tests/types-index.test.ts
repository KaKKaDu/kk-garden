import { describe, expect, it } from '@jest/globals';
import * as types from '../../types/index.js';

describe('types entry point', () => {
  it('loads every runtime export', () => {
    const missing: string[] = Object.entries(types)
      .filter(([, value]) => value === undefined)
      .map(([name]) => name);

    expect(missing).toEqual([]);
  });

  it('exports the directions and the role and status lists', () => {
    expect(types.directions).toHaveLength(4);
    expect(types.userRoles.length).toBeGreaterThan(0);
    expect(types.userStatuses.length).toBeGreaterThan(0);
  });
});
