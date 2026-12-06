import { describe, expect, it } from '@jest/globals';
import { GridConstants } from '../grid-constants.js';

describe('GridConstants', () => {
  it('keeps the cell size and the grid size', () => {
    const constants: GridConstants = new GridConstants(16, 40, 30);

    expect(constants.cellSize).toBe(16);
    expect(constants.columns).toBe(40);
    expect(constants.rows).toBe(30);
  });

  it('computes the canvas size from the cells', () => {
    const constants: GridConstants = new GridConstants(16, 40, 30);

    expect(constants.canvasWidth).toBe(640);
    expect(constants.canvasHeight).toBe(480);
  });

  it('turns into a DTO', () => {
    expect(new GridConstants(32, 20, 20).toDto()).toEqual({
      size: 32,
      columns: 20,
      rows: 20,
    });
  });

  it('is rebuilt from its DTO', () => {
    const restored: GridConstants = GridConstants.fromDto({
      size: 8,
      columns: 10,
      rows: 5,
    });

    expect(restored).toBeInstanceOf(GridConstants);
    expect(restored.canvasWidth).toBe(80);
    expect(restored.canvasHeight).toBe(40);
  });

  it('gives an empty canvas for an empty grid', () => {
    expect(new GridConstants(16, 0, 0).canvasWidth).toBe(0);
  });
});
