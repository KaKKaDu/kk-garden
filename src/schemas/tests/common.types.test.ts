import { describe, expect, it } from '@jest/globals';
import { directions } from '../../types/common.types.js';

describe('common types', () => {
  it('lists the four directions clockwise from the top', () => {
    expect(directions).toEqual(['top', 'right', 'bottom', 'left']);
  });

  it('has no repeated direction', () => {
    expect(new Set(directions).size).toBe(directions.length);
  });
});
