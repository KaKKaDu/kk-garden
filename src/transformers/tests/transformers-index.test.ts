import { describe, expect, it } from '@jest/globals';
import * as transformers from '../index.js';

describe('transformers entry point', () => {
  it('loads every export', () => {
    const missing: string[] = Object.entries(transformers)
      .filter(([, value]) => value === undefined)
      .map(([name]) => name);

    expect(missing).toEqual([]);
  });

  it('exports both transformers with their two methods', () => {
    expect(typeof transformers.gardenDrawDataTransformer.toDto).toBe(
      'function'
    );
    expect(typeof transformers.gardenDrawDataTransformer.fromDto).toBe(
      'function'
    );
    expect(typeof transformers.spriteDataTransformer.toDto).toBe('function');
    expect(typeof transformers.spriteDataTransformer.fromDto).toBe('function');
  });
});
