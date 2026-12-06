import { afterEach, describe, expect, it, jest } from '@jest/globals';
import { densityPick } from '../density-pick.js';

type Item = { name: string; density?: number };

const items = new Map<string, Item>([
  ['a', { name: 'a', density: 1 }],
  ['b', { name: 'b', density: 3 }],
]);

describe('densityPick', () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('picks by weight: a low random value picks the first entry', () => {
    jest.spyOn(Math, 'random').mockReturnValue(0.1);

    expect(densityPick(items)).toEqual({
      key: 'a',
      data: { name: 'a', density: 1 },
    });
  });

  it('picks by weight: a value past the first share picks the second entry', () => {
    jest.spyOn(Math, 'random').mockReturnValue(0.5);

    expect(densityPick(items).key).toBe('b');
  });

  it('never picks entries without a positive density', () => {
    const map = new Map<string, Item>([
      ['none', { name: 'none' }],
      ['zero', { name: 'zero', density: 0 }],
      ['only', { name: 'only', density: 5 }],
    ]);

    for (let index = 0; index < 20; index++) {
      expect(densityPick(map).key).toBe('only');
    }
  });

  it('returns the last entry when the random value reaches the total', () => {
    jest.spyOn(Math, 'random').mockReturnValue(0.9999999999);

    expect(densityPick(items).key).toBe('b');
  });

  it('follows the weights over many picks', () => {
    const counts: Record<string, number> = { a: 0, b: 0 };
    for (let index = 0; index < 4000; index++) {
      counts[densityPick(items).key]++;
    }

    expect(counts.b / counts.a).toBeGreaterThan(2);
    expect(counts.b / counts.a).toBeLessThan(4);
  });
});
