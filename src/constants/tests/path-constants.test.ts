import { describe, expect, it } from '@jest/globals';
import { PathConstants } from '../path-constants.js';

describe('PathConstants', () => {
  const constants: PathConstants = new PathConstants(
    { turn: 0.2, accuracy: 0.8 },
    { paths: 3, maxLength: 40, minLength: 10 }
  );

  it('exposes the number of paths and their lengths', () => {
    expect(constants.pathsCount).toBe(3);
    expect(constants.maxPathLength).toBe(40);
    expect(constants.minPathLength).toBe(10);
  });

  it('exposes the turn weight and the accuracy', () => {
    expect(constants.turnWeight).toBe(0.2);
    expect(constants.accuracy).toBe(0.8);
  });
});
