import { describe, expect, it } from '@jest/globals';
import { DecorationConstants } from '../decoration-constants.js';

describe('DecorationConstants', () => {
  const constants: DecorationConstants = new DecorationConstants(
    { density: 0.4, frequency: 3 },
    { padding: 2 }
  );

  it('exposes the density and the frequency', () => {
    expect(constants.decorationsDensity).toBe(0.4);
    expect(constants.decorationsFrequency).toBe(3);
  });

  it('exposes the padding', () => {
    expect(constants.padding).toBe(2);
  });

  it('keeps zero values', () => {
    const empty: DecorationConstants = new DecorationConstants(
      { density: 0, frequency: 0 },
      { padding: 0 }
    );

    expect([
      empty.decorationsDensity,
      empty.decorationsFrequency,
      empty.padding,
    ]).toEqual([0, 0, 0]);
  });
});
